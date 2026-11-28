import { Hono } from "hono";
import { db } from "../db/index.js";
import { sql } from "drizzle-orm";

const database = new Hono();

database.get("/", async (c) => {
  try {
    const result = await db.execute(sql`SELECT NOW()`);

    return c.json({
      status: "connected",
      database: result.rows,
    });
  } catch (error) {
    console.error(error);

    return c.json({ status: "disconnected" }, 500);
  }
});

export default database;
