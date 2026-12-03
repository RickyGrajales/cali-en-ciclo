import { getDb } from "../../../db";
import { contributions } from "../../../db/schema";
import { desc, eq, lt } from "drizzle-orm";

const options = { headers: { "Cache-Control": "no-store" } };
const fields = { id: contributions.id, category: contributions.category, message: contributions.message, date: contributions.createdAt };
const pageSize = 12;

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("antes");
  const cursor = raw === null ? undefined : Number(raw);
  if (cursor !== undefined && (!Number.isSafeInteger(cursor) || cursor < 1)) return Response.json({ error: "Página inválida." }, { status: 400 });
  const rows = await getDb().select(fields).from(contributions)
    .where(cursor === undefined ? undefined : lt(contributions.id, cursor))
    .orderBy(desc(contributions.id)).limit(pageSize + 1);
  return Response.json({ items: rows.slice(0, pageSize), more: rows.length > pageSize }, options);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Origen inválido." }, { status: 403 });
  const body: unknown = await request.json().catch(() => null);
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const message = typeof input?.message === "string" ? input.message.trim() : "";
  const category = input?.category;
  const requestId = input?.requestId;
  if (message.length < 3 || message.length > 600 || typeof category !== "string" || !["Pregunta", "Comentario", "Propuesta"].includes(category)
    || typeof requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(requestId)) {
    return Response.json({ error: "Elige un tipo de aporte y escribe entre 3 y 600 caracteres." }, { status: 400 });
  }
  const db = getDb();
  const added = await db.insert(contributions).values({ requestId, message, category }).onConflictDoNothing().returning(fields);
  const item = added[0] ?? (await db.select(fields).from(contributions).where(eq(contributions.requestId, requestId)).limit(1))[0];
  return Response.json({ item }, { ...options, status: added.length ? 201 : 200 });
}
