// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.util.Base64;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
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
      "chat.proto.js", "image.proto.js", "dist", "img", "war/static", "web");

  /** The model engine of the TrainedModel component, which Android apps use too. */
  private static final String AIMODEL = "/aimodel/";

  /** Headers that Java sets itself, or that belong to this server only. */
  private static final Set<String> SKIPPED = Set.of("host", "connection", "content-length",
      "expect", "upgrade", "transfer-encoding", "accept-encoding", "origin", "referer");

  private static final HttpClient CLIENT = HttpClient.newBuilder()
      .followRedirects(HttpClient.Redirect.NORMAL)
      .connectTimeout(Duration.ofSeconds(20))
      .build();

  public static void main(String[] args) throws IOException {
    Path root = Paths.get(args.length > 0 ? args[0] : ".").toRealPath();
    int port = args.length > 1 ? Integer.parseInt(args[1]) : 8000;
    HttpServer server = HttpServer.create(
        new InetSocketAddress(InetAddress.getByName("127.0.0.1"), port), 0);
    server.createContext("/", exchange -> handle(root, exchange));
    server.createContext("/_proxy", exchange -> proxy(port, exchange));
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

  /**
   * Fetches a page for the Web component, because browsers block most websites for scripts.
   *
   * <p>Only the page that this server serves may use it. Another website cannot send the
   * X-AppLab-Proxy header without permission, and the Host check stops a website that points
   * its own name at this computer.
   */
  private static void proxy(int port, HttpExchange exchange) throws IOException {
    try {
      String host = exchange.getRequestHeaders().getFirst("Host");
      String origin = exchange.getRequestHeaders().getFirst("Origin");
      if (!exchange.getRequestMethod().equals("POST")
          || !"1".equals(exchange.getRequestHeaders().getFirst("X-AppLab-Proxy"))
          || !(("localhost:" + port).equals(host) || ("127.0.0.1:" + port).equals(host))
          || !("http://" + host).equals(origin)) {
        exchange.sendResponseHeaders(403, -1);
        return;
      }
      byte[] body = exchange.getRequestBody().readAllBytes();
      HttpResponse<byte[]> response;
      try {
        URI uri = URI.create(exchange.getRequestHeaders().getFirst("X-Proxy-Url"));
        if (!"http".equalsIgnoreCase(uri.getScheme()) && !"https".equalsIgnoreCase(uri.getScheme())) {
          throw new IllegalArgumentException("Only http and https addresses work.");
        }
        String method = exchange.getRequestHeaders().getFirst("X-Proxy-Method");
        HttpRequest.Builder request = HttpRequest.newBuilder(uri).timeout(Duration.ofSeconds(60))
            .method(method, body.length == 0 ? HttpRequest.BodyPublishers.noBody()
                : HttpRequest.BodyPublishers.ofByteArray(body));
        String headers = exchange.getRequestHeaders().getFirst("X-Proxy-Headers");
        if (headers != null) {
          String text = new String(Base64.getDecoder().decode(headers), StandardCharsets.UTF_8);
          for (String line : text.split("\n")) {
            int colon = line.indexOf(": ");
            if (colon > 0 && !SKIPPED.contains(line.substring(0, colon).toLowerCase(Locale.ROOT))) {
              request.header(line.substring(0, colon), line.substring(colon + 2));
            }
          }
        }
        response = CLIENT.send(request.build(), HttpResponse.BodyHandlers.ofByteArray());
      } catch (InterruptedException | IOException | RuntimeException e) {
        exchange.getResponseHeaders().set("X-Proxy-Error",
            URLEncoder.encode(String.valueOf(e.getMessage()), StandardCharsets.UTF_8));
        exchange.sendResponseHeaders(502, -1);
        return;
      }
      response.headers().firstValue("Content-Type")
          .ifPresent(type -> exchange.getResponseHeaders().set("Content-Type", type));
      exchange.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
      byte[] answer = response.body();
      exchange.sendResponseHeaders(response.statusCode(), answer.length == 0 ? -1 : answer.length);
      if (answer.length > 0) {
        exchange.getResponseBody().write(answer);
      }
    } finally {
      exchange.close();
    }
  }

  private static Path resolve(Path root, String requestPath) {
    if (requestPath.startsWith(AIMODEL)) {
      Path file = root.resolveSibling("lib").resolve("aimodel").resolve("assets");
      String name = requestPath.substring(AIMODEL.length());
      return name.matches("[a-z-]+\\.(js|json|bin)") && Files.isRegularFile(file.resolve(name))
          ? file.resolve(name) : null;
    }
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
