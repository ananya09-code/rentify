import { serve } from "@hono/node-server";
import { Hono } from "hono";
import boss from "./routes/boss.js";
import database from "./routes/database.js";
const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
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
