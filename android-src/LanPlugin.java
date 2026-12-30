package com.phb.dungeons;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.wifi.WifiManager;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;

/** Действия для игры: открыть её для друзей в домашней сети, закрыть и найти открытые игры рядом, обменяться с другом кодами. */
@CapacitorPlugin(name = "Lan")
public class LanPlugin extends Plugin {
    private final Object line = new Object();
    private Lan.Game game;
    private WifiManager.MulticastLock hear;

    @PluginMethod
    public void open(PluginCall call) {
        String name = call.getString("name", "Игра");
        new Thread(() -> {
            try {
                JSObject r = new JSObject();
                synchronized (line) {
                    if (game == null) {
                        game = Lan.open(name);
                        listen(true);
                    }
                    r.put("port", game.port());
                }
                JSArray ips = new JSArray();
                for (Lan.Net n : Lan.addresses()) ips.put(n.ip);
                r.put("ips", ips);
                r.put("phone", true);
                call.resolve(r);
            } catch (Exception e) {
                call.reject(e.getMessage());
            }
        }, "lan-open").start();
    }

    @PluginMethod
    public void close(PluginCall call) {
        new Thread(() -> {
            stop();
            call.resolve();
        }, "lan-close").start();
    }

    @PluginMethod
    public void find(PluginCall call) {
        new Thread(() -> {
            try {
                JSONArray games = Lan.find(1300);
                call.resolve(new JSObject().put("games", games));
            } catch (Exception e) {
                call.reject(e.getMessage());
            }
        }, "lan-find").start();
    }

    /** Отправить код другу любой программой на телефоне: игрок сам выбирает какой и кому. */
    @PluginMethod
    public void share(PluginCall call) {
        String text = call.getString("text", "");
        if (text == null || text.isEmpty() || text.length() > 2000) {
            call.reject("нечего отправлять");
            return;
        }
        getActivity().runOnUiThread(() -> {
            try {
                Intent send = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
                getActivity().startActivity(Intent.createChooser(send, "Отправить другу"));
                call.resolve();
            } catch (RuntimeException e) {
                call.reject(e.getMessage());
            }
        });
    }

    /** Скопированное сообщение друга. Игра спрашивает его, только когда игрок нажал кнопку, а поле для кода пустое. */
    @PluginMethod
    public void paste(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            String text = "";
            try {
                ClipboardManager clip = (ClipboardManager) getContext().getSystemService(Context.CLIPBOARD_SERVICE);
                ClipData data = clip == null ? null : clip.getPrimaryClip();
                CharSequence s = data == null || data.getItemCount() == 0 ? null : data.getItemAt(0).coerceToText(getContext());
                if (s != null) text = s.subSequence(0, Math.min(s.length(), 4000)).toString();
            } catch (RuntimeException e) {
                // буфер закрыт: игрок вставит код в поле сам
            }
            call.resolve(new JSObject().put("text", text));
        });
    }

    @Override
    protected void handleOnDestroy() {
        new Thread(this::stop, "lan-close").start();
        super.handleOnDestroy();
    }

    private void stop() {
        synchronized (line) {
            if (game == null) return;
            game.close();
            game = null;
            listen(false);
        }
    }

    /** Без этого Wi-Fi в телефоне может не пропускать вопросы «кто открыл игру?». */
    private void listen(boolean on) {
        try {
            if (hear == null) {
                WifiManager wifi = (WifiManager) getContext().getApplicationContext().getSystemService(Context.WIFI_SERVICE);
                if (wifi == null) return;
                hear = wifi.createMulticastLock("dungeons");
                hear.setReferenceCounted(false);
            }
            if (on) hear.acquire();
            else if (hear.isHeld()) hear.release();
        } catch (RuntimeException e) {
            // поиск может не сработать, но вход по адресу останется
        }
    }
}
