import { checks } from "./src/checks";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  LAB_DB?: {
    prepare(sql: string): { all(): Promise<{ results: typeof checks }> };
  };
}
export default {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== "/api/lab")
      return env.ASSETS.fetch(request);
    if (request.method !== "GET")
      return new Response(null, { status: 405, headers: { Allow: "GET" } });
    if (env.LAB_DB) {
      try {
        const { results } = await env.LAB_DB.prepare(
          "SELECT source, target, result FROM public_checks WHERE published = 1 ORDER BY id LIMIT 20",
        ).all();
        if (results.length) return Response.json(results);
      } catch {
        console.warn("Lab archive unavailable, serving the bundled checks.");
      }
    }
    return Response.json(checks);
  },
};
