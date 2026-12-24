package com.phb.dungeons;
import java.io.*;
import java.util.*;
/** проверка сервера телефона на обычном компьютере: команды open ИМЯ, close, find, count */
public class Main {
    public static void main(String[] a) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, "UTF-8")); PrintStream out = new PrintStream(System.out, true, "UTF-8"); Lan.Game g = null; String s;
        while ((s = in.readLine()) != null) {
            try {
                if (s.startsWith("open ")) { g = Lan.open(s.substring(5)); out.println("{\"port\":" + g.port() + "}"); }
                else if (s.equals("close")) { if (g != null) g.close(); g = null; out.println("{}"); }
                else if (s.equals("find")) out.println(Lan.find(1300));
                else if (s.equals("ips")) { List<String> l = new ArrayList<>(); for (Lan.Net n : Lan.addresses()) l.add("\"" + n.ip + " " + (n.all == null ? "-" : n.all.getHostAddress()) + "\""); out.println(l); }
            } catch (Exception e) { out.println("{\"err\":\"" + e + "\"}"); }
        }
        System.exit(0);
    }
}
