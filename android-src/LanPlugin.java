package com.phb.dungeons;

import android.content.Context;
import android.net.wifi.WifiManager;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;

/** Действия для игры: открыть её для друзей в домашней сети, закрыть и найти открытые игры рядом. */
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
