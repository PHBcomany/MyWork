package com.phb.dungeons;

import android.app.Activity;
import android.app.Application;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.yandex.mobile.ads.common.AdError;
import com.yandex.mobile.ads.common.AdRequest;
import com.yandex.mobile.ads.common.AdRequestError;
import com.yandex.mobile.ads.common.AdTheme;
import com.yandex.mobile.ads.common.ImpressionData;
import com.yandex.mobile.ads.common.YandexAds;
import com.yandex.mobile.ads.interstitial.InterstitialAd;
import com.yandex.mobile.ads.interstitial.InterstitialAdEventListener;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoadListener;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoader;

/**
 * Реклама на весь экран. Когда её показать, решает игра: страница видит этот класс как window.dgAds.
 * Здесь реклама только скачивается заранее и показывается, а о каждом шаге страница узнаёт через window.dgAd(слово):
 * open (открылась), close (закрыта), fail (не вышло), none (показывать нечего).
 * Этот файл есть только в сборке с номером рекламного блока.
 */
@CapacitorPlugin(name = "Ads")
public class AdsPlugin extends Plugin {
    private static final String TAG = "DungeonsAds";
    private static final long OLD = 50 * 60_000L;                                          // скачанная реклама устаревает
    private static final long STUCK = 75_000;                                             // дольше реклама на экране не держится: закрываем сами
    private static final long[] AGAIN = { 30_000, 60_000, 120_000, 300_000, 600_000 };     // паузы после неудачи, всё длиннее

    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Runnable next = this::fetch;
    private final Runnable stuck = this::rescue;
    private String unit;
    private InterstitialAdLoader loader;
    private InterstitialAd kept;   // скачана и ждёт
    private InterstitialAd shown;  // сейчас на экране
    private Activity page;         // её окно
    private int fails;
    private boolean loading;
    private volatile boolean ready;
    private volatile boolean open;
    private volatile long keptAt;
    private volatile String last = "";

    @Override
    public void load() {
        unit = getContext().getString(R.string.ad_unit);
        getBridge().getWebView().addJavascriptInterface(new Box(), "dgAds");
        getActivity().getApplication().registerActivityLifecycleCallbacks(pages);
    }

    /** Следим за окном рекламы: если оно закрылось молча, игра всё равно пойдёт дальше. */
    private final Application.ActivityLifecycleCallbacks pages = new Application.ActivityLifecycleCallbacks() {
        @Override
        public void onActivityCreated(Activity a, Bundle b) {
            if (a.getClass().getName().startsWith("com.yandex.mobile.ads.")) page = a;
        }

        @Override
        public void onActivityDestroyed(Activity a) {
            if (a != page) return;
            page = null;
            if (open) ui.postDelayed(AdsPlugin.this::lost, 1500);
        }

        @Override
        public void onActivityStarted(Activity a) { }

        @Override
        public void onActivityResumed(Activity a) { }

        @Override
        public void onActivityPaused(Activity a) {
            // рекламу закрыли: игра идёт дальше сразу. Саму весть о закрытии старые телефоны приносят с опозданием до 10 секунд
            if (a == page && a.isFinishing()) ui.postDelayed(AdsPlugin.this::left, 300);
        }

        @Override
        public void onActivityStopped(Activity a) { }

        @Override
        public void onActivitySaveInstanceState(Activity a, Bundle b) { }
    };

    private void lost() {
        if (open && page == null) done("close");
    }

    private void left() {
        if (open) done("close");
    }

    /** Рекламу никто не закрыл (телефон положили) или она не закрывается: убираем её окно сами, игра за ней вечно стоять не должна. */
    private void rescue() {
        if (!open) return;
        Log.w(TAG, "висит слишком долго, закрывается само" + (page == null ? ", окна уже нет" : ""));
        if (page != null) page.finish();
        ui.postDelayed(this::left, 1500);
    }

    /** То, что видит страница. Вызовы приходят из чужого потока, а библиотека рекламы работает только в главном. */
    public final class Box {
        @JavascriptInterface
        public void load() {
            ui.post(AdsPlugin.this::start);
        }

        @JavascriptInterface
        public boolean ready() {
            return ready && SystemClock.elapsedRealtime() - keptAt < OLD;
        }

        @JavascriptInterface
        public boolean showing() {
            return open;
        }

        @JavascriptInterface
        public void show() {
            ui.post(AdsPlugin.this::display);
        }

        /** Звук в игре выключен: реклама тоже молчит. */
        @JavascriptInterface
        public void mute(boolean off) {
            ui.post(() -> YandexAds.getAdVolumeController().setMuted(off));
        }

        @JavascriptInterface
        public void cancel() {
            ui.post(AdsPlugin.this::drop);
        }

        /** Для проверки: что сейчас с рекламой. */
        @JavascriptInterface
        public String about() {
            return "библиотека " + YandexAds.getLibraryVersion() + ", готова: " + ready + ", на экране: " + open + ", ошибок подряд: " + fails + (last.isEmpty() ? "" : ", последняя: " + last);
        }
    }

    /** Первый раз библиотека просыпается здесь, а не при запуске приложения: вход в игру от неё не медленнее. */
    private void start() {
        if (loader == null) {
            YandexAds.setUserConsent(false);     // личные данные для подбора рекламы не передаём
            YandexAds.setLocationTracking(false);
            YandexAds.initialize(getContext().getApplicationContext(), () -> Log.i(TAG, "готово"));
            loader = new InterstitialAdLoader(getActivity());
        }
        fetch();
    }

    private void fetch() {
        ui.removeCallbacks(next);
        if (loader == null || loading || open) return;
        if (kept != null && SystemClock.elapsedRealtime() - keptAt < OLD) return;
        forget();
        loading = true;
        loader.loadAd(new AdRequest.Builder(unit).setPreferredTheme(AdTheme.DARK).build(), new InterstitialAdLoadListener() {
            @Override
            public void onAdLoaded(InterstitialAd ad) {
                loading = false;
                fails = 0;
                last = "";
                kept = ad;
                keptAt = SystemClock.elapsedRealtime();
                ready = true;
                Log.i(TAG, "скачана");
            }

            @Override
            public void onAdFailedToLoad(AdRequestError e) {
                loading = false;
                last = e.getCode() + " " + e.getDescription();
                Log.w(TAG, "не скачана: " + last);
                // сразу просить ещё раз нельзя: нет связи или рекламы, и телефон грелся бы зря
                ui.postDelayed(next, AGAIN[Math.min(fails++, AGAIN.length - 1)]);
            }
        });
    }

    private void forget() {
        ready = false;
        if (kept != null) kept.setAdEventListener(null);
        kept = null;
    }

    private void display() {
        Activity at = getActivity();
        if (open) return;
        if (kept == null || SystemClock.elapsedRealtime() - keptAt >= OLD || at == null || at.isFinishing()) {
            tell("none");
            fetch();
            return;
        }
        final InterstitialAd me = kept; // вести от прошлой рекламы могут опоздать: слушаем только ту, что на экране
        shown = me;
        kept = null;
        ready = false;
        me.setAdEventListener(new InterstitialAdEventListener() {
            @Override
            public void onAdShown() {
                if (me != shown) return;
                open = true;
                ui.postDelayed(stuck, STUCK);
                tell("open");
            }

            @Override
            public void onAdFailedToShow(AdError e) {
                if (me != shown) return;
                last = e.getDescription();
                Log.w(TAG, "не показана: " + last);
                done("fail");
            }

            @Override
            public void onAdDismissed() {
                if (me == shown) done("close");
            }

            @Override
            public void onAdClicked() { }

            @Override
            public void onAdImpression(ImpressionData data) { }
        });
        me.show(at);
    }

    /** Игра не дождалась и пошла дальше: эту рекламу больше не слушаем, следующую скачиваем. */
    private void drop() {
        if (open || shown == null) return;
        shown.setAdEventListener(null);
        shown = null;
        ui.postDelayed(next, 5000);
    }

    private void done(String word) {
        open = false;
        ui.removeCallbacks(stuck);
        if (shown != null) shown.setAdEventListener(null);
        shown = null;
        tell(word);
        ui.postDelayed(next, 2000); // следующая скачивается заранее
    }

    private void tell(String word) {
        Log.i(TAG, word);
        WebView web = getBridge() == null ? null : getBridge().getWebView();
        if (web != null) web.evaluateJavascript("window.dgAd&&dgAd('" + word + "')", null);
    }

    @Override
    protected void handleOnDestroy() {
        ui.removeCallbacksAndMessages(null);
        getActivity().getApplication().unregisterActivityLifecycleCallbacks(pages);
        page = null;
        if (loader != null) loader.cancelLoading();
        loader = null;
        forget();
        if (shown != null) shown.setAdEventListener(null);
        shown = null;
        open = false;
    }
}
