"use client";

import Honeypot, { caughtBot } from "./Honeypot";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/prefs";

type Msg = { id: number; text: string; at: string };

// Demo messaging: messages are kept in this browser only until the backend exists.
const key = (propertyId: number) => `chalbi-chat-${propertyId}`;

function load(propertyId: number): Msg[] {
  try {
    const raw = localStorage.getItem(key(propertyId));
    return raw ? (JSON.parse(raw) as Msg[]) : [];
  } catch {
    return [];
  }
}

function save(propertyId: number, msgs: Msg[]) {
  try {
    localStorage.setItem(key(propertyId), JSON.stringify(msgs));
  } catch {
    /* storage unavailable: messages live in memory only */
  }
}

export default function MessageHost({ propertyId, hostName, propertyName }: { propertyId: number; hostName: string; propertyName: string }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [user] = useUser();

  function openChat() {
    if (!user) {
      router.push(`/signin?why=message&next=${encodeURIComponent(`/property/${propertyId}`)}`);
      return;
    }
    setMsgs(load(propertyId));
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [open, msgs]);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (caughtBot(e.currentTarget, "message-host")) return;
    const t = text.trim();
    if (!t) return;
    const next = [...msgs, { id: msgs.length + 1, text: t, at: new Date().toISOString() }];
    setMsgs(next);
    save(propertyId, next);
    setText("");
  }

  return (
    <>
      <button type="button" onClick={openChat} className="border border-ink rounded-lg px-5 py-3 font-semibold hover:bg-surface transition">
        Message host
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-black/40 flex items-end md:items-center justify-center p-0 md:p-6" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label={`Message ${hostName}`} className="bg-white w-full md:max-w-[480px] h-[85vh] md:h-[600px] rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
              <span className="w-10 h-10 rounded-full bg-deep text-white flex items-center justify-center font-semibold">{hostName.charAt(0)}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{hostName}</p>
                <p className="text-xs text-muted truncate">{propertyName}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="w-9 h-9 rounded-full hover:bg-surface">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3 bg-surface">
              <p className="text-xs text-center text-muted bg-white border border-line rounded-xl px-3 py-2">
                Demo: your messages are saved on this device only. Live messaging with hosts arrives with the backend.
              </p>
              {msgs.length === 0 && <p className="text-sm text-muted text-center mt-6">Ask about rooms, meals, transport or your dates.</p>}
              {msgs.map((m) => (
                <div key={m.id} className="self-end max-w-[80%] bg-deep text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm whitespace-pre-wrap break-words">
                  {m.text}
                  <span className="block text-[10px] opacity-60 mt-1 text-right">{new Date(m.at).toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <form onSubmit={send} className="relative flex gap-2 p-4 border-t border-line">
              <Honeypot />
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message…" aria-label="Message" className="flex-1 border border-line rounded-full px-4 py-2.5 text-sm outline-none focus:border-brand" />
              <button type="submit" disabled={!text.trim()} className="bg-brand text-white rounded-full px-5 text-sm font-semibold disabled:opacity-40">Send</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
