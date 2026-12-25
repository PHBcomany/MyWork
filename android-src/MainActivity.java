package com.phb.dungeons;

import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;

import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

/** Игра на весь экран, экран не гаснет, кнопка «Назад» сначала закрывает окна в игре, пропавшая страница открывается заново. */
public class MainActivity extends BridgeActivity {
    private static volatile int fontsRound;
    private static final long[] falls = new long[3];
    private static int fallCount;
    private boolean pageGone, shown;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(LanPlugin.class);
        registerPlugin(SavePlugin.class);
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideBars();
        letFontsGo();
        watchPage();
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView web = getBridge() == null ? null : getBridge().getWebView();
                if (web == null) {
                    moveTaskToBack(true);
                    return;
                }
                web.evaluateJavascript("window.dgBack?window.dgBack():0", answer -> {
                    if (!"1".equals(answer)) moveTaskToBack(true);
                });
            }
        });
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    /** После возврата в игру система ещё раз показывает свои полосы, поэтому прячем их и чуть позже. */
    @Override
    public void onResume() {
        super.onResume();
        View top = getWindow().getDecorView();
        top.postDelayed(this::hideBars, 350);
        top.postDelayed(this::hideBars, 1500);
    }

    /**
     * Системный браузер при запуске берёт у сервисов Google шрифты и держит эту связь до сборки мусора, иногда целую минуту.
     * Если сервисы в это время перезапустятся, Android закроет вместе с ними и игру. Поэтому первую минуту убираем мусор сами.
     */
    private static void letFontsGo() {
        final int round = ++fontsRound;
        Thread t = new Thread(() -> {
            for (long pause : new long[] { 1200, 1300, 2000, 3000, 5000, 9000, 15000, 24000 }) {
                SystemClock.sleep(pause);
                if (round != fontsRound) return;
                Runtime.getRuntime().gc();
                System.runFinalization();
            }
        }, "fonts");
        t.setDaemon(true);
        t.start();
    }

    /**
     * Телефону не хватило памяти, и он закрыл страницу игры. Без нашего ответа Android закрыл бы вместе с ней и игру.
     * Открываем её заново: сразу, если игра на экране, иначе когда игрок в неё вернётся. Четвёртый раз за две минуты уже не пробуем.
     */
    private void watchPage() {
        if (getBridge() == null) return;
        getBridge().addWebViewListener(new WebViewListener() {
            @Override
            public boolean onRenderProcessGone(WebView web, RenderProcessGoneDetail detail) {
                int i = fallCount++ % falls.length;
                long now = SystemClock.elapsedRealtime(), old = falls[i];
                falls[i] = now;
                if (old > 0 && now - old < 120000) return false;
                pageGone = true;
                if (shown) recreate();
                return true;
            }
        });
    }

    @Override
    public void onStart() {
        super.onStart();
        shown = true;
        if (pageGone) recreate();
    }

    @Override
    public void onStop() {
        shown = false;
        super.onStop();
    }

    @Override
    public void onDestroy() {
        WebView web = getBridge() == null ? null : getBridge().getWebView();
        super.onDestroy();
        closePage(web);
    }

    /**
     * Capacitor закрывает страницу, когда её окно уходит с экрана. Если система пересоздала окно раньше первого кадра,
     * прежняя страница оставалась работать невидимой и мешала новой: вместо героя был чёрный экран.
     */
    private static void closePage(WebView web) {
        if (web == null) return;
        if (web.getParent() instanceof ViewGroup) ((ViewGroup) web.getParent()).removeView(web);
        web.destroy();
    }

    private void hideBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bars.hide(WindowInsetsCompat.Type.systemBars());
    }
}
