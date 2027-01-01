package com.phb.dungeons;

import android.graphics.Rect;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;

import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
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
    private float keyboard;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(LanPlugin.class);
        registerPlugin(SavePlugin.class);
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideBars();
        watchBars();
        letFontsGo();
        watchPage();
        watchKeyboard();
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
     * Экранная клавиатура ложится поверх игры, и поле ввода оказывалось под ней. Говорим странице, какая доля её высоты
     * снизу закрыта, и она сама поднимает поле над клавиатурой. Размер страницы при этом не меняется.
     */
    private void watchKeyboard() {
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        View top = getWindow().getDecorView();
        ViewCompat.setOnApplyWindowInsetsListener(top, (v, insets) -> {
            v.post(this::tellKeyboard);
            return ViewCompat.onApplyWindowInsets(v, fit(v, insets));
        });
        top.getViewTreeObserver().addOnGlobalLayoutListener(this::tellKeyboard);
    }

    /**
     * Вырез камеры: с Android 15 система кладёт игру и под него, и кнопки у края оказались бы под камерой. Оставляем там тёмную полосу,
     * как на прежних телефонах. Клавиатура: свежий системный браузер сам сдвигает страницу над ней, а игра поднимает поле ввода сама,
     * вместе выходило бы два сдвига. Поэтому браузеру о клавиатуре не говорим.
     */
    private static WindowInsetsCompat fit(View v, WindowInsetsCompat insets) {
        Insets hole = insets.getInsets(WindowInsetsCompat.Type.displayCutout());
        if (v.getPaddingLeft() != hole.left || v.getPaddingTop() != hole.top || v.getPaddingRight() != hole.right || v.getPaddingBottom() != hole.bottom) {
            v.setPadding(hole.left, hole.top, hole.right, hole.bottom);
        }
        if (Build.VERSION.SDK_INT < 30) return insets;
        return new WindowInsetsCompat.Builder(insets)
            .setInsets(WindowInsetsCompat.Type.displayCutout(), Insets.NONE)
            .setInsets(WindowInsetsCompat.Type.ime(), Insets.NONE)
            .setVisible(WindowInsetsCompat.Type.ime(), false)
            .build();
    }

    private void tellKeyboard() {
        WebView web = getBridge() == null ? null : getBridge().getWebView();
        if (web == null || web.getHeight() == 0) return;
        View top = getWindow().getDecorView();
        Rect seen = new Rect();
        int[] at = new int[2];
        top.getWindowVisibleDisplayFrame(seen);
        top.getLocationOnScreen(at);
        int free = seen.bottom - at[1];
        WindowInsetsCompat insets = ViewCompat.getRootWindowInsets(top);
        if (insets != null) free = Math.min(free, top.getHeight() - insets.getInsets(WindowInsetsCompat.Type.ime()).bottom);
        web.getLocationInWindow(at);
        float part = Math.max(0, at[1] + web.getHeight() - free) / (float) web.getHeight();
        if (part < 0.12f || part >= 1) part = 0; // узкая полоса внизу: это кнопки телефона, а не клавиатура
        if (Math.abs(part - keyboard) < 0.005f) return;
        boolean closed = part == 0;
        keyboard = part;
        web.evaluateJavascript("window.dgKb&&dgKb(" + part + ")", null);
        if (closed) hideBarsSoon();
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
     * прежняя страница оставалась работать невидимой рядом с новой и занимала память и видеокарту.
     */
    private static void closePage(WebView web) {
        if (web == null) return;
        if (web.getParent() instanceof ViewGroup) ((ViewGroup) web.getParent()).removeView(web);
        web.destroy();
    }

    /**
     * До Android 11 экранная клавиатура возвращает полосы телефона, и после неё они остаются лежать поверх игры:
     * край экрана с кнопками закрыт. Система говорит, что показала полосы, и мы прячем их, когда клавиатуры уже нет.
     */
    @SuppressWarnings("deprecation")
    private void watchBars() {
        if (Build.VERSION.SDK_INT >= 30) return;
        getWindow().getDecorView().setOnSystemUiVisibilityChangeListener(seen -> {
            if ((seen & View.SYSTEM_UI_FLAG_HIDE_NAVIGATION) == 0) hideBarsSoon();
        });
    }

    /** Клавиатура уезжает не сразу, поэтому пробуем несколько раз. Пока она на экране, полосы не трогаем. */
    private void hideBarsSoon() {
        View top = getWindow().getDecorView();
        for (long pause : new long[] { 80, 500, 1500 }) {
            top.postDelayed(() -> {
                if (keyboard == 0) hideBars();
            }, pause);
        }
    }

    private void hideBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bars.hide(WindowInsetsCompat.Type.systemBars());
    }
}
