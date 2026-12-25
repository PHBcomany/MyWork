package com.phb.dungeons;

import org.java_websocket.WebSocket;
import org.java_websocket.WebSocketImpl;
import org.java_websocket.drafts.Draft;
import org.java_websocket.drafts.Draft_6455;
import org.java_websocket.exceptions.InvalidDataException;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.protocols.Protocol;
import org.java_websocket.server.WebSocketServer;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.InterfaceAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.net.SocketTimeoutException;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Игра по домашней сети на телефоне: тот же сервер пересылки и тот же поиск, что в программе для Windows (electron/lan.js).
 * Сервер ничего не решает в самой игре: положение героев и врагов присылают сами игроки.
 */
final class Lan {
    static final int PORT = 47800, FIND = 47801, PROTO = 1;
    private static final int MAX_PLAYERS = 10, MAX_BYTES = 48 * 1024, MAX_RATE = 90, MAX_QUEUE = 200;
    /** Метка этого запуска: по ней поиск узнаёт свою же открытую игру и не показывает одну игру дважды. */
    private static final String ME = Long.toString(System.nanoTime() ^ (long) (Math.random() * (1L << 52)) & Long.MAX_VALUE, 36);

    private Lan() { }

    /** Адрес телефона в домашней сети и адрес «всем сразу». */
    static final class Net {
        final String ip;
        final InetAddress all;

        Net(String ip, InetAddress all) {
            this.ip = ip;
            this.all = all;
        }
    }

    static List<Net> addresses() {
        List<Net> out = new ArrayList<>();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                // мобильный интернет и VPN друзьям не видны
                if (!n.isUp() || n.isLoopback() || n.isPointToPoint() || n.getName().matches("(rmnet|ccmni|dummy|tun|ppp|clat|v4-).*")) continue;
                for (InterfaceAddress a : n.getInterfaceAddresses()) {
                    if (!(a.getAddress() instanceof Inet4Address) || a.getAddress().isLinkLocalAddress()) continue;
                    out.add(new Net(a.getAddress().getHostAddress(), a.getBroadcast()));
                }
            }
        } catch (SocketException e) {
            // сети нет: список останется пустым
        }
        Collections.sort(out, (a, b) -> rank(a.ip) - rank(b.ip));
        return out;
    }

    private static int rank(String ip) {
        return ip.startsWith("192.168.") ? 0 : ip.startsWith("10.") ? 1 : ip.startsWith("127.") ? 3 : 2;
    }

    /** Открытая игра этого телефона: сервер и ответы на поиск. */
    static final class Game {
        private final Relay relay;
        private final DatagramSocket answer;

        private Game(Relay relay, DatagramSocket answer) {
            this.relay = relay;
            this.answer = answer;
        }

        int port() {
            return relay.getPort();
        }

        void close() {
            if (answer != null) answer.close();
            relay.shut();
        }
    }

    static Game open(String name) throws IOException {
        // обычный порт может быть занят другой программой: берём следующий
        Relay relay = null;
        for (int i = 0; i < 10 && relay == null; i++) relay = Relay.start(PORT + (i > 0 ? i + 1 : 0));
        if (relay == null) throw new IOException("не удалось открыть порт");
        return new Game(relay, answer(name, relay));
    }

    /** Хозяин отвечает на вопрос «кто открыл игру?». */
    private static DatagramSocket answer(String name, Relay relay) {
        final DatagramSocket s;
        try {
            s = new DatagramSocket(null);
            s.setReuseAddress(true);
            s.bind(new InetSocketAddress(FIND));
        } catch (SocketException e) {
            return null; // поиск не сработает, но вход по адресу останется
        }
        Thread t = new Thread(() -> {
            byte[] buf = new byte[100];
            while (!s.isClosed()) {
                try {
                    DatagramPacket q = new DatagramPacket(buf, buf.length);
                    s.receive(q);
                    JSONObject m = new JSONObject(new String(buf, 0, q.getLength(), StandardCharsets.UTF_8));
                    if (!"dungeons".equals(m.optString("g")) || m.optInt("q") != 1) continue;
                    byte[] a = new JSONObject().put("g", "dungeons").put("p", PROTO).put("id", ME).put("name", cut(name, 24)).put("port", relay.getPort()).put("n", relay.count()).toString().getBytes(StandardCharsets.UTF_8);
                    s.send(new DatagramPacket(a, a.length, q.getSocketAddress()));
                } catch (JSONException e) {
                    // чужое сообщение
                } catch (IOException e) {
                    if (s.isClosed()) return;
                    try {
                        Thread.sleep(200);
                    } catch (InterruptedException x) {
                        return;
                    }
                }
            }
        }, "lan-answer");
        t.setDaemon(true);
        t.start();
        return s;
    }

    /** Поиск: спрашиваем всех в домашней сети несколько раз за секунду с лишним и собираем ответы. */
    static JSONArray find(int ms) throws JSONException {
        Map<String, JSONObject> seen = new LinkedHashMap<>();
        try (DatagramSocket s = new DatagramSocket()) {
            s.setBroadcast(true);
            byte[] ask = "{\"g\":\"dungeons\",\"q\":1}".getBytes(StandardCharsets.UTF_8), buf = new byte[400];
            long end = System.nanoTime() + ms * 1000000L, next = 0;
            while (true) {
                long now = System.nanoTime();
                if (now >= end) break;
                if (now >= next) {
                    next = now + 400000000L;
                    Set<InetAddress> to = new LinkedHashSet<>();
                    to.add(InetAddress.getByName("255.255.255.255"));
                    to.add(InetAddress.getByName("127.0.0.1"));
                    for (Net n : addresses()) if (n.all != null) to.add(n.all);
                    for (InetAddress a : to) {
                        try {
                            s.send(new DatagramPacket(ask, ask.length, a, FIND));
                        } catch (IOException e) {
                            // по этой сети сейчас не отправить
                        }
                    }
                }
                s.setSoTimeout((int) Math.max(1, Math.min(end - now, Math.max(0, next - now)) / 1000000L));
                try {
                    DatagramPacket q = new DatagramPacket(buf, buf.length);
                    s.receive(q);
                    JSONObject m = new JSONObject(new String(buf, 0, q.getLength(), StandardCharsets.UTF_8));
                    int port = m.optInt("port");
                    if (!"dungeons".equals(m.optString("g")) || m.optInt("p") != PROTO || port < 1024 || port > 65535 || seen.size() > 20) continue;
                    String ip = q.getAddress().getHostAddress(), name = cut(m.optString("name"), 24), id = cut(m.optString("id"), 16), key = id.isEmpty() ? ip + ":" + port : id;
                    if (id.equals(ME)) continue;
                    // из нескольких адресов одного устройства берём тот, до которого проще дойти
                    JSONObject was = seen.get(key);
                    if (was != null && rank(was.getString("ip")) < rank(ip)) continue;
                    seen.put(key, new JSONObject().put("ip", ip).put("port", port).put("name", name.isEmpty() ? "Игра" : name).put("n", Math.max(1, Math.min(MAX_PLAYERS, m.optInt("n")))));
                } catch (SocketTimeoutException | JSONException e) {
                    // никто не ответил или сообщение чужое
                }
            }
        } catch (IOException e) {
            // сети нет
        }
        JSONArray out = new JSONArray();
        for (JSONObject g : seen.values()) out.put(g);
        return out;
    }

    private static String cut(String s, int n) {
        return s == null ? "" : s.length() > n ? s.substring(0, n) : s;
    }

    /** Игрок: номер, последнее присланное положение и счёт сообщений за секунду. */
    private static final class Player {
        final String id;
        final WebSocket ws;
        String last = "{}";

        Player(String id, WebSocket ws) {
            this.id = id;
            this.ws = ws;
        }
    }

    private static final class Rate {
        long from;
        int n;
    }

    /** Пересылка: сообщение игрока получают все остальные. */
    private static final class Relay extends WebSocketServer {
        private final Map<WebSocket, Player> players = new LinkedHashMap<>();
        private final Map<WebSocket, Rate> rates = new LinkedHashMap<>();
        private final CountDownLatch ready = new CountDownLatch(1);
        private volatile boolean started;
        private int next = 1;

        private Relay(int port) {
            super(new InetSocketAddress(port), 2, Collections.<Draft>singletonList(new Draft_6455(Collections.emptyList(), Collections.singletonList(new Protocol("")), MAX_BYTES)));
            setReuseAddr(true);
            setTcpNoDelay(true);
            // телефон мог уйти из сети без прощания
            setConnectionLostTimeout(6);
        }

        static Relay start(int port) {
            Relay r = new Relay(port);
            r.setDaemon(true);
            r.start();
            try {
                r.ready.await(4, TimeUnit.SECONDS);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            if (r.started) return r;
            r.shut();
            return null;
        }

        synchronized int count() {
            return players.size();
        }

        @Override
        public void onStart() {
            started = true;
            ready.countDown();
        }

        @Override
        public void onError(WebSocket ws, Exception e) {
            if (ws == null) ready.countDown();
        }

        @Override
        public synchronized void onOpen(WebSocket ws, ClientHandshake h) {
            if (rates.size() >= MAX_PLAYERS * 3) {
                ws.close(4001, "full");
                return;
            }
            rates.put(ws, new Rate());
        }

        @Override
        public synchronized void onClose(WebSocket ws, int code, String reason, boolean remote) {
            rates.remove(ws);
            Player p = players.remove(ws);
            if (p != null) tell(p, "{\"t\":\"peers\",\"c\":\"\",\"p\":[],\"x\":[\"" + p.id + "\"]}");
        }

        @Override
        public void onMessage(WebSocket ws, ByteBuffer raw) {
            // игра присылает только текст
        }

        @Override
        public synchronized void onMessage(WebSocket ws, String raw) {
            Rate r = rates.get(ws);
            if (r == null) return;
            long now = System.nanoTime();
            if (now - r.from > 1000000000L) {
                r.from = now;
                r.n = 0;
            }
            if (++r.n > MAX_RATE) {
                if (r.n > MAX_RATE * 4) ws.close(4003, "rate");
                return;
            }
            JSONObject m;
            try {
                m = new JSONObject(raw);
            } catch (JSONException e) {
                return;
            }
            Player p = players.get(ws);
            if (p == null) {
                if (!"hi".equals(m.optString("t")) || m.optInt("p") != PROTO) ws.close(4004, "version");
                else if (players.size() >= MAX_PLAYERS) ws.close(4001, "full");
                else enter(ws);
                return;
            }
            JSONObject d = m.optJSONObject("d");
            if (d == null || !"p".equals(m.optString("t")) || !"".equals(m.optString("c", "?"))) return;
            p.last = d.toString();
            tell(p, "{\"t\":\"peers\",\"c\":\"\",\"p\":[[\"" + p.id + "\"," + p.last + "]],\"x\":[]}");
        }

        private void enter(WebSocket ws) {
            Player p = new Player("p" + next++, ws);
            StringBuilder all = new StringBuilder();
            for (Player o : players.values()) all.append(all.length() > 0 ? "," : "").append("[\"").append(o.id).append("\",").append(o.last).append(']');
            players.put(ws, p);
            send(p, "{\"t\":\"me\",\"id\":\"" + p.id + "\"}");
            send(p, "{\"t\":\"peers\",\"c\":\"\",\"p\":[" + all + "],\"x\":[]}");
            tell(p, "{\"t\":\"peers\",\"c\":\"\",\"p\":[[\"" + p.id + "\",{}]],\"x\":[]}");
        }

        private void tell(Player from, String s) {
            for (Player o : players.values()) if (o != from) send(o, s);
        }

        private static void send(Player p, String s) {
            // у кого связь встала, тому не копим старое
            if (p.ws.isOpen() && !(p.ws instanceof WebSocketImpl && ((WebSocketImpl) p.ws).outQueue.size() > MAX_QUEUE)) p.ws.send(s);
        }

        /** Код 4000: хозяин закрыл игру, гости не ждут возвращения. */
        void shut() {
            try {
                for (WebSocket ws : new ArrayList<>(getConnections())) ws.close(4000, "closed");
                Thread.sleep(150);
                stop(300);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }
    }
}
