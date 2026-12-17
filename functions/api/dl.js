// DL Genie — /api/dl (v9)
// Streams an Instagram CDN file back with Content-Disposition: attachment
// so the browser saves it instead of playing it. Restricted to Instagram
// CDN hosts so the endpoint cannot be used as an open proxy. Every
// failure returns a plain, honest message — never an uncaught throw.

const ALLOWED_HOST_SUFFIXES = [".cdninstagram.com", ".fbcdn.net", ".instagram.com"];

const BROWSER_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Accept": "*/*",
  "Accept-Language": "en-US,en;q=0.9",
  "Referer": "https://www.instagram.com/",
};

function safeName(raw) {
  const cleaned = String(raw || "dlgenie")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return cleaned || "dlgenie";
}

function textError(message, status) {
  return new Response(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function handleDl(request) {
  try {
    const url = new URL(request.url);
    const target = url.searchParams.get("u");
    const name = safeName(url.searchParams.get("name"));

    if (!target) return textError("Missing u parameter.", 400);

    let media;
    try {
      media = new URL(target);
    } catch {
      return textError("Invalid media URL.", 400);
    }

    const host = media.hostname.toLowerCase();
    const allowed =
      media.protocol === "https:" &&
      ALLOWED_HOST_SUFFIXES.some((s) => host === s.slice(1) || host.endsWith(s));
    if (!allowed) {
      return textError("Only Instagram CDN files can be downloaded here.", 403);
    }

    // Time out only the connect phase; once headers arrive the stream
    // must be free to run to completion.
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    let upstream;
    try {
      upstream = await fetch(media.toString(), {
        headers: BROWSER_HEADERS,
        redirect: "follow",
        signal: ctrl.signal,
      });
    } catch {
      return textError(
        "The file could not be reached. Instagram CDN links expire — fetch the post again to get a fresh link.",
        502
      );
    } finally {
      clearTimeout(timer);
    }

    if (!upstream.ok || !upstream.body) {
      return textError(
        "Instagram refused that file request. The link may have expired — fetch the post again to get a fresh link.",
        502
      );
    }

    const headers = new Headers();
    const type = upstream.headers.get("Content-Type");
    if (type) headers.set("Content-Type", type);
    const len = upstream.headers.get("Content-Length");
    if (len) headers.set("Content-Length", len);
    headers.set("Content-Disposition", 'attachment; filename="' + name + '"');
    headers.set("Cache-Control", "private, max-age=300");
    headers.set("X-Content-Type-Options", "nosniff");

    return new Response(upstream.body, { status: 200, headers });
  } catch {
    return textError(
      "Something went wrong while preparing that download. Fetch the post again and retry.",
      502
    );
  }
}

export async function onRequestGet(context) {
  return handleDl(context.request);
}
