import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth, trustedOrigins } from "./auth/index.js";
import boss from "./routes/boss.js";
import database from "./routes/database.js";

const app = new Hono();

app.use("*", cors({ origin: trustedOrigins, credentials: true }));

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.all("/api/auth/*", (c) => auth.handler(c.req.raw));

app.get("/api/me", async (c) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  return c.json(session.user);
});

app.route("/boss", boss);

app.route("/database", database);

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
