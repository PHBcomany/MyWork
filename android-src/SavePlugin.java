package com.phb.dungeons;

import android.webkit.JavascriptInterface;

import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Вторая копия сохранения: обычный файл в памяти игры. Страница видит её как window.dgSave, так же как в программе для Windows.
 * Если память страницы пропадёт или испортится, герои вернутся из файла. Прошлая сессия лежит рядом, в dungeons.prev.json.
 */
@CapacitorPlugin(name = "Save")
public class SavePlugin extends Plugin {
    private static final int MAX = 8_000_000; // настоящее сохранение в десятки раз меньше
    private static final long PAUSE = 10;     // секунд: чаще не пишем, чтобы запись не мешала игре

    private final ScheduledExecutorService writer = Executors.newSingleThreadScheduledExecutor();
    private final Object line = new Object(); // короткий замок для текста: игра никогда не ждёт записи на диск
    private final Object disk = new Object();
    private File now;
    private File old;
    private String text;       // ещё не записано
    private boolean planned;
    private boolean kept;      // копия прошлой сессии уже отложена
    private volatile boolean away;

    /** Объект должен появиться до загрузки страницы: игра читает сохранение самым первым делом. */
    @Override
    public void load() {
        File dir = getContext().getFilesDir();
        now = new File(dir, "dungeons.json");
        old = new File(dir, "dungeons.prev.json");
        getBridge().getWebView().addJavascriptInterface(new Box(), "dgSave");
    }

    /** То, что видит страница. */
    public final class Box {
        @JavascriptInterface
        public String get() {
            synchronized (line) {
                if (text != null) return text;
            }
            synchronized (disk) {
                String t = read(now);
                return t != null ? t : read(old);
            }
        }

        @JavascriptInterface
        public boolean put(String t) {
            if (t == null || t.length() > MAX || !t.startsWith("{")) return false;
            boolean soon = away;
            synchronized (line) {
                text = t;
                if (planned && !soon) return true;
                planned = true;
            }
            try {
                writer.schedule(SavePlugin.this::write, soon ? 0 : PAUSE, TimeUnit.SECONDS);
            } catch (RejectedExecutionException e) {
                write(); // окно игры уже закрывается
            }
            return true;
        }
    }

    /** Игру свернули: система может закрыть её в любой момент, поэтому пишем сразу. */
    @Override
    protected void handleOnPause() {
        away = true;
        write();
        super.handleOnPause();
    }

    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        away = false;
    }

    @Override
    protected void handleOnDestroy() {
        write();
        writer.shutdown();
        super.handleOnDestroy();
    }

    /** Пишем рядом и только потом меняем файл: недописанного сохранения не бывает. */
    private void write() {
        synchronized (disk) {
            String t;
            synchronized (line) {
                t = text;
                planned = false;
            }
            if (t == null) return;
            if (heroes(t) < 0) { // испорченный текст не должен заменить хороший файл
                synchronized (line) {
                    if (text == t) text = null;
                }
                return;
            }
            try {
                if (!kept) {
                    String last = read(now);
                    if (last != null && heroes(last) > 0) store(old, last);
                    kept = true;
                }
                store(now, t);
                synchronized (line) {
                    if (text == t) text = null; // пока писали, игра могла прислать новое
                }
            } catch (IOException e) {
                // память телефона заполнена: останется прошлая копия, следующее сохранение попробует снова
            }
        }
    }

    private static void store(File f, String t) throws IOException {
        File part = new File(f.getPath() + ".tmp");
        try (FileOutputStream out = new FileOutputStream(part)) {
            out.write(t.getBytes(StandardCharsets.UTF_8));
            out.getFD().sync();
        }
        if (!part.renameTo(f)) throw new IOException("не удалось заменить " + f.getName());
    }

    private static String read(File f) {
        if (!f.isFile()) return null;
        try (InputStream in = new FileInputStream(f)) {
            ByteArrayOutputStream all = new ByteArrayOutputStream((int) f.length() + 1);
            byte[] part = new byte[16384];
            for (int n; (n = in.read(part)) > 0; ) all.write(part, 0, n);
            String t = all.toString("UTF-8");
            return heroes(t) >= 0 ? t : null;
        } catch (IOException e) {
            return null;
        }
    }

    /** Сколько героев в сохранении; -1, если текст испорчен. */
    private static int heroes(String t) {
        try {
            return new JSONObject(t).getJSONArray("chars").length();
        } catch (JSONException e) {
            return -1;
        }
    }
}
