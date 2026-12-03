"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

type Contribution = { id: number; category: string; message: string; date: string; };
const formattedDate = (value: string) => new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(new Date(value.replace(" ", "T") + "Z"));

export default function Conversation() {
  const [items, setItems] = useState<Contribution[]>([]);
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("Comentario");
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [readError, setReadError] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const pending = useRef<{key: string; id: string} | null>(null);
  const failedCursor = useRef<number | undefined>(undefined);
  const load = useCallback(async (cursor?: number) => {
    setLoading(true); setReadError(false); failedCursor.current = cursor;
    try {
      const response = await fetch("/api/aportes" + (cursor ? "?antes=" + cursor : ""), {cache:"no-store"});
      if (!response.ok) throw new Error();
      const data = await response.json() as {items: Contribution[]; more: boolean};
      setItems(previous => cursor ? [...previous, ...data.items.filter(item => !previous.some(old => old.id === item.id))] : data.items);
      setMore(data.more);
    } catch { setReadError(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  async function post(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (message.trim().length < 3) { setNotice("Escribe al menos 3 caracteres."); return; }
    setSending(true); setNotice("");
    const key = JSON.stringify([category, message.trim()]);
    if (pending.current?.key !== key) pending.current = { key, id: crypto.randomUUID() };
    try {
      const response = await fetch("/api/aportes", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ category, message:message.trim(), requestId:pending.current.id }) });
      if (!response.ok) throw new Error();
      setMessage(""); pending.current = null; setNotice("Tu aporte ya está publicado.");
      await load();
    } catch { setNotice("No se pudo publicar. Tu texto sigue aquí para que vuelvas a intentarlo."); }
    finally { setSending(false); }
  }
  return <section className="conversation" id="conversacion"><div className="wrap conversation-grid">
    <div><p className="eyebrow">Espacio de interacción</p><h2>La palabra es<br/><em>del barrio.</em></h2>
    <p>¿Qué dificulta entregar los materiales reciclables en tu sector? Comparte una experiencia, una pregunta o una propuesta para el equipo.</p>
    <p className="small-note">Los aportes se muestran a quienes tengan acceso al blog. Escribe sin nombres, teléfonos ni direcciones personales.</p></div>
    <div><form onSubmit={post}><label htmlFor="category">Tipo de aporte</label>
    <select id="category" value={category} onChange={e=>setCategory(e.target.value)}><option>Comentario</option><option>Pregunta</option><option>Propuesta</option></select>
    <label htmlFor="message">Tu aporte</label><textarea id="message" value={message} onChange={e=>setMessage(e.target.value)} required minLength={3} maxLength={600} rows={4} placeholder="En mi sector…"/>
    <div className="formfoot"><small>{message.length}/600</small><button className="button" disabled={sending || loading} type="submit">{sending ? "Publicando…" : "Publicar aporte"}</button></div>
    <div className="notice" role="status">{notice}</div></form>
    <div className="readers"><h3>Aportes de lectores</h3>
    {readError && <p role="status">No se pudieron cargar los aportes. <button className="inlineBtn" onClick={()=>load(failedCursor.current)}>Reintentar</button></p>}
    {!items.length && !loading && !readError && <p>Aún no hay aportes publicados. Puedes iniciar la conversación.</p>}
    {items.map(item=><article key={item.id} className="reader"><small>{item.category} · {formattedDate(item.date)}</small><p>{item.message}</p></article>)}
    {loading && <p role="status">Cargando aportes…</p>}
    {more && !loading && !readError && <button className="inlineBtn" onClick={()=>load(items[items.length-1]?.id)}>Ver más aportes</button>}</div></div>
    </div></section>;
}
