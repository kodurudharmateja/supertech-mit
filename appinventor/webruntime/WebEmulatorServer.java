// Copyright 2026 Supertech
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * Serves the "Test in Web" page on this computer only.
 *
 * <p>Usage: java WebEmulatorServer.java [folder] [port]
 */
public class WebEmulatorServer {
  private static final Map<String, String> TYPES = Map.of(
      "html", "text/html; charset=utf-8",
      "js", "text/javascript; charset=utf-8",
      "css", "text/css; charset=utf-8",
      "svg", "image/svg+xml",
      "png", "image/png",
      "gif", "image/gif",
      "ttf", "font/ttf",
      "woff2", "font/woff2");

  /** The only files and folders that are served. */
  private static final List<String> SERVED = List.of("index.html", "protobuf-7.5.3.min.js",
      "chat.proto.js", "image.proto.js", "dist", "img", "war/static");

  public static void main(String[] args) throws IOException {
    Path root = Paths.get(args.length > 0 ? args[0] : ".").toRealPath();
    int port = args.length > 1 ? Integer.parseInt(args[1]) : 8000;
    HttpServer server = HttpServer.create(
        new InetSocketAddress(InetAddress.getByName("127.0.0.1"), port), 0);
    server.createContext("/", exchange -> handle(root, exchange));
    server.setExecutor(Executors.newFixedThreadPool(8));
    server.start();
    System.out.println("Test in Web is ready at http://localhost:" + port
        + " (press Ctrl+C to stop)");
  }

  private static void handle(Path root, HttpExchange exchange) throws IOException {
    try {
      String method = exchange.getRequestMethod();
      if (!method.equals("GET") && !method.equals("HEAD")) {
        exchange.sendResponseHeaders(405, -1);
        return;
      }
      Path file = resolve(root, exchange.getRequestURI().getPath());
      if (file == null) {
        exchange.sendResponseHeaders(404, -1);
        return;
      }
      String name = file.getFileName().toString();
      String extension = name.substring(name.lastIndexOf('.') + 1);
      exchange.getResponseHeaders().set("Content-Type",
          TYPES.getOrDefault(extension, "application/octet-stream"));
      exchange.getResponseHeaders().set("Cache-Control", "no-cache");
      long size = Files.size(file);
      if (method.equals("HEAD")) {
        exchange.getResponseHeaders().set("Content-Length", Long.toString(size));
        exchange.sendResponseHeaders(200, -1);
        return;
      }
      exchange.sendResponseHeaders(200, size == 0 ? -1 : size);
      if (size > 0) {
        Files.copy(file, exchange.getResponseBody());
      }
    } finally {
      exchange.close();
    }
  }

  private static Path resolve(Path root, String requestPath) {
    String relative = requestPath.equals("/") ? "index.html" : requestPath.substring(1);
    try {
      Path file = root.resolve(relative).normalize();
      if (!Files.isRegularFile(file)) {
        return null;
      }
      for (String allowed : SERVED) {
        if (file.startsWith(root.resolve(allowed))) {
          return file;
        }
      }
    } catch (RuntimeException e) {
      // Not a valid path on this system.
    }
    return null;
  }
}
