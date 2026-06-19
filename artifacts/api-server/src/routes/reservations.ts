import { Router } from "express";
import { db } from "@workspace/db";
import { reservationsTable } from "@workspace/db";
import { eq, gte, sql } from "drizzle-orm";
import {
  CreateReservationBody,
  UpdateReservationBody,
  GetReservationParams,
  UpdateReservationParams,
  DeleteReservationParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/reservations", async (req, res) => {
  try {
    const reservations = await db.select().from(reservationsTable).orderBy(reservationsTable.createdAt);
    res.json(reservations.map(r => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to list reservations");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/reservations", async (req, res) => {
  const parsed = CreateReservationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation error", details: parsed.error.issues });
    return;
  }
  try {
    const [reservation] = await db.insert(reservationsTable).values({
      ...parsed.data,
      status: "pending",
    }).returning();
    res.status(201).json({ ...reservation, createdAt: reservation.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to create reservation");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/reservations/:id", async (req, res) => {
  const parsed = GetReservationParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    const [reservation] = await db.select().from(reservationsTable).where(eq(reservationsTable.id, parsed.data.id));
    if (!reservation) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ ...reservation, createdAt: reservation.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to get reservation");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/reservations/:id", async (req, res) => {
  const paramParsed = UpdateReservationParams.safeParse({ id: Number(req.params.id) });
  if (!paramParsed.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  const bodyParsed = UpdateReservationBody.safeParse(req.body);
  if (!bodyParsed.success) {
    res.status(400).json({ error: "Validation error", details: bodyParsed.error.issues });
    return;
  }
  try {
    const [reservation] = await db
      .update(reservationsTable)
      .set(bodyParsed.data)
      .where(eq(reservationsTable.id, paramParsed.data.id))
      .returning();
    if (!reservation) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ ...reservation, createdAt: reservation.createdAt.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to update reservation");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/reservations/:id", async (req, res) => {
  const parsed = DeleteReservationParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    const result = await db.delete(reservationsTable).where(eq(reservationsTable.id, parsed.data.id)).returning();
    if (!result.length) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete reservation");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const [totalResult] = await db.select({ count: sql<number>`count(*)::int` }).from(reservationsTable);
    const [todayResult] = await db.select({ count: sql<number>`count(*)::int` }).from(reservationsTable).where(eq(reservationsTable.date, today));
    const [upcomingResult] = await db.select({ count: sql<number>`count(*)::int` }).from(reservationsTable).where(gte(reservationsTable.date, today));
    const [guestsResult] = await db.select({ sum: sql<number>`coalesce(sum(guests), 0)::int` }).from(reservationsTable);
    res.json({
      totalReservations: totalResult?.count ?? 0,
      todayReservations: todayResult?.count ?? 0,
      upcomingReservations: upcomingResult?.count ?? 0,
      totalGuests: guestsResult?.sum ?? 0,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
