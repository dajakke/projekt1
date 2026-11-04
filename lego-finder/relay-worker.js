// Optional Brickognize relay for Brick Finder.
//
// Brickognize's API may not send CORS headers, which stops the phone browser
// from reading its response directly. This tiny Cloudflare Worker forwards the
// request and adds the CORS headers so the browser is allowed to read it.
//
// Deploy (free, ~5 min, all from a browser):
//   1. Sign in at https://dash.cloudflare.com  ->  Workers & Pages  ->  Create  ->  Worker.
//   2. Replace the starter code with everything in this file, then Deploy.
//   3. Copy the worker URL (e.g. https://brick-relay.<you>.workers.dev).
//   4. In Brick Finder: Settings -> "Brickognize relay URL" -> paste it -> Save.
//
// Nothing is stored; the worker just passes the image through to Brickognize.

const UPSTREAM = "https://api.brickognize.com/predict/";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (request.method !== "POST") return new Response("POST only", { status: 405, headers: CORS });

    // Rebuild the multipart body so the upstream boundary is always valid.
    const form = await request.formData();
    const out = new FormData();
    const img = form.get("query_image");
    if (!img) return new Response(JSON.stringify({ error: "missing query_image" }), { status: 400, headers: { ...CORS, "content-type": "application/json" } });
    out.append("query_image", img, "piece.jpg");

    const upstream = await fetch(UPSTREAM, { method: "POST", body: out });
    const body = await upstream.arrayBuffer();
    return new Response(body, {
      status: upstream.status,
      headers: { ...CORS, "content-type": upstream.headers.get("content-type") || "application/json" },
    });
  },
};
