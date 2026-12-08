import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv, type ViteDevServer } from "vite";
import path from "node:path";

const API_ROUTES = "team|projects|blog|contact|member-pdf";

type ApiModule = { default: { fetch: (request: Request) => Promise<Response> } };

/** Runs the real `api/*.ts` serverless handlers inside `vite dev`, so the
 * frontend can fetch `/api/*` locally exactly like it does on Vercel. */
function localApi(): {
  name: string;
  configureServer: (server: ViteDevServer) => void;
} {
  return {
    name: "local-api-serverless",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url ?? "").split("?")[0];
        const match = new RegExp(`^/api/(${API_ROUTES})$`).exec(pathname);
        if (!match) return next();

        const startedAt = Date.now();
        try {
          const module = (await server.ssrLoadModule(`/api/${match[1]}.ts`)) as ApiModule;
          const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost:5173"}`);

          const headers = new Headers();
          if (req.headers["content-type"]) {
            headers.set("Content-Type", String(req.headers["content-type"]));
          }

          const init: RequestInit = { method: req.method ?? "GET", headers };
          if (req.method !== "GET" && req.method !== "HEAD") {
            init.body = await new Promise<string>((resolve, reject) => {
              const chunks: Buffer[] = [];
              req.on("data", (chunk: Buffer) => chunks.push(chunk));
              req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
              req.on("error", reject);
            });
          }

          const response = await module.default.fetch(new Request(url, init));
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
          console.log(`[api] ${req.method} ${pathname} -> ${response.status} (${Date.now() - startedAt}ms)`);
        } catch (error) {
          console.error(`[api] ${pathname} failed:`, error);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Local API handler failed." }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load .env into process.env so the local API handlers can read
  // HYGRAPH_ENDPOINT / HYGRAPH_POSTS_TOKEN / HYGRAPH_CONTACT_TOKEN / SITE_URL.
  const env = loadEnv(mode, import.meta.dirname, "");
  for (const [key, value] of Object.entries(env)) {
    process.env[key] ??= value;
  }

  return {
    plugins: [tailwindcss(), react(), localApi()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
