import { Router } from "express";
import { db } from "@workspace/db";
import { menuItemsTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/menu", async (req, res) => {
  try {
    const items = await db.select().from(menuItemsTable).orderBy(menuItemsTable.category, menuItemsTable.name);
    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Failed to list menu items");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/menu/categories", async (req, res) => {
  try {
    const categories = await db
      .select({
        name: menuItemsTable.category,
        count: sql<number>`count(*)::int`,
      })
      .from(menuItemsTable)
      .groupBy(menuItemsTable.category)
      .orderBy(menuItemsTable.category);
    res.json(categories);
  } catch (err) {
    req.log.error({ err }, "Failed to list menu categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
