// DL Genie — Worker entry (v12)
// Routes /api/* to the engine modules and everything else to the static
// assets binding. The engine logic lives in functions/api/ (shared with
// the Pages format); this file is only wiring. /api/* always returns
// JSON, even on unexpected errors — the tool UI depends on it.

import { handleFetch } from "./functions/api/fetch.js";
import { handleDl } from "./functions/api/dl.js";

function jsonError(message, code, status) {
  return new Response(
    JSON.stringify({ ok: false, error: message, code, retryable: true }),
    { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } }
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      if (path === "/api/fetch") {
        if (request.method === "GET" || request.method === "HEAD") {
          return new Response(
            JSON.stringify({ ok: true, service: "dlgenie", version: 12 }),
            { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } }
          );
        }
        if (request.method === "POST") {
          return await handleFetch(request, ctx);
        }
        return jsonError("Use POST with a JSON body, or GET for the health check.", "INVALID_URL", 405);
      }

      if (path === "/api/dl") {
        if (request.method === "GET" || request.method === "HEAD") {
          return await handleDl(request);
        }
        return jsonError("Use GET with a media URL.", "INVALID_URL", 405);
      }

      if (path.startsWith("/api/")) {
        return jsonError("That API route does not exist.", "NOT_FOUND", 404);
      }
    } catch (err) {
      return jsonError(
        "Something went wrong on the server. Wait a few seconds and try again.",
        "UPSTREAM_ERROR",
        502
      );
    }

    return env.ASSETS.fetch(request);
  },
};
