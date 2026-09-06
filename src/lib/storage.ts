import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { desc, eq } from "drizzle-orm";
import { getDb, hasDatabaseUrl } from "@/db/client";
import { events as eventsTable, recommendationSessions } from "@/db/schema";
import type { AnalyticsEvent, RecommendationResult } from "@/lib/types";
import { nanoid } from "nanoid";

const DATA_DIR = path.join(process.cwd(), ".data");
const RESULTS_FILE = path.join(DATA_DIR, "results.json");
const EVENTS_FILE = path.join(DATA_DIR, "events.json");

type ResultStore = Record<string, RecommendationResult>;

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, value: T) {
  await ensureDataDir();
  await writeFile(file, JSON.stringify(value, null, 2), "utf8");
}

export async function saveResult(result: RecommendationResult): Promise<RecommendationResult> {
  const db = getDb();
  if (db) {
    await db
      .insert(recommendationSessions)
      .values({
        id: result.id,
        shareSlug: result.shareSlug,
        mode: result.mode,
        questionnaireVersion: result.questionnaireVersion,
        profileJson: result.profile,
        recommendationJson: result,
        catalogVersion: result.catalogVersion,
        rulesVersion: result.rulesVersion,
        createdAt: new Date(result.createdAt),
      })
      .onConflictDoUpdate({
        target: recommendationSessions.shareSlug,
        set: {
          recommendationJson: result,
          profileJson: result.profile,
          catalogVersion: result.catalogVersion,
          rulesVersion: result.rulesVersion,
        },
      });
    return result;
  }

  const store = await readJson<ResultStore>(RESULTS_FILE, {});
  store[result.shareSlug] = result;
  await writeJson(RESULTS_FILE, store);
  return result;
}

export async function getResult(slug: string): Promise<RecommendationResult | null> {
  const db = getDb();
  if (db) {
    const rows = await db
      .select()
      .from(recommendationSessions)
      .where(eq(recommendationSessions.shareSlug, slug))
      .limit(1);
    const row = rows[0];
    if (!row) return null;
    return row.recommendationJson as RecommendationResult;
  }

  const store = await readJson<ResultStore>(RESULTS_FILE, {});
  return store[slug] ?? null;
}

export async function listResults(limit = 50): Promise<RecommendationResult[]> {
  const db = getDb();
  if (db) {
    const rows = await db
      .select()
      .from(recommendationSessions)
      .orderBy(desc(recommendationSessions.createdAt))
      .limit(limit);
    return rows.map((row) => row.recommendationJson as RecommendationResult);
  }

  const store = await readJson<ResultStore>(RESULTS_FILE, {});
  return Object.values(store)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export async function trackEvent(
  eventName: string,
  payload: Partial<Omit<AnalyticsEvent, "id" | "eventName" | "createdAt">> = {},
): Promise<AnalyticsEvent> {
  const event: AnalyticsEvent = {
    id: nanoid(10),
    eventName,
    sessionId: payload.sessionId,
    toolId: payload.toolId,
    page: payload.page,
    referrer: payload.referrer,
    metadata: payload.metadata,
    createdAt: new Date().toISOString(),
  };

  const db = getDb();
  if (db) {
    await db.insert(eventsTable).values({
      id: event.id,
      sessionId: event.sessionId,
      eventName: event.eventName,
      toolId: event.toolId,
      page: event.page,
      referrer: event.referrer,
      metadata: event.metadata ?? null,
      createdAt: new Date(event.createdAt),
    });
    return event;
  }

  const events = await readJson<AnalyticsEvent[]>(EVENTS_FILE, []);
  events.push(event);
  await writeJson(EVENTS_FILE, events.slice(-5000));
  return event;
}

export async function listEvents(limit = 200): Promise<AnalyticsEvent[]> {
  const db = getDb();
  if (db) {
    const rows = await db.select().from(eventsTable).orderBy(desc(eventsTable.createdAt)).limit(limit);
    return rows.map((row) => ({
      id: row.id,
      sessionId: row.sessionId ?? undefined,
      eventName: row.eventName,
      toolId: row.toolId ?? undefined,
      page: row.page ?? undefined,
      referrer: row.referrer ?? undefined,
      metadata: (row.metadata as Record<string, unknown> | null) ?? undefined,
      createdAt: row.createdAt.toISOString(),
    }));
  }

  const events = await readJson<AnalyticsEvent[]>(EVENTS_FILE, []);
  return events.slice(-limit).reverse();
}

export function persistenceMode(): "postgres" | "file" {
  return hasDatabaseUrl() ? "postgres" : "file";
}
