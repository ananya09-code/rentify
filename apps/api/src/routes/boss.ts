import { Hono } from "hono";

const boss = new Hono();

boss.get("/", (c) => {
  return c.text("Hello bossjnka annany!");
});
export default boss;
