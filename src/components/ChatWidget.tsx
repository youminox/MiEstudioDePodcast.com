"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de MiEstudioDePodcast.com. Dime cuántas personas grabarán, tu presupuesto aproximado y si harás solo audio o videopodcast, y te recomiendo el micrófono, interfaz, cámara o iluminación exacta en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Shure MV7+ o Røde PodMic USB para grabar en casa con eco?",
  "¿Qué interfaz XLR necesito para conectar 2 o 4 micrófonos?",
  "¿Mejor cámara 4K sin sobrecalentamiento para videopodcast?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("medp-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("medp_visitor_id");
      if (!vid) {
        vid = `medp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("medp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestro Configurador Interactivo de Estudio y Presupuesto arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, calcula tu equipo ideal con nuestro Configurador de Estudio en MiEstudioDePodcast.com/configurador/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#231812]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#231812] px-4 py-3 text-[#faf4ed]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8be99] text-sm font-black text-[#231812]">
                🎙️
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor MiEstudioDePodcast
                </p>
                <p className="font-mono text-[10px] text-[#e8be99]">
                  En línea · Audio, Vídeo 4K &amp; Acústica
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#e8be99] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf4ed] p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#231812] text-[#faf4ed]"
                      : "border border-[#e5d2c0] bg-white text-[#231812] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e5d2c0] bg-white px-3.5 py-2 text-[#785c4c]">
                  Analizando equipos y compatibilidad de estudio...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e5d2c0] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#e5d2c0] bg-[#faf4ed] px-2.5 py-1 text-[10px] font-semibold text-[#543c2e] hover:border-[#c86d3b] hover:text-[#231812] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#e5d2c0] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Micrófono para 2 personas con 400€..."
              className="flex-1 rounded-full border border-[#e5d2c0] bg-[#faf4ed]/50 px-3.5 py-2 text-xs text-[#231812] outline-none focus:border-[#231812]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#231812] px-4 py-2 text-xs font-extrabold text-[#faf4ed] hover:bg-[#3d2a20] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full border border-[#e8be99]/50 bg-[#231812] px-4 py-3 text-xs font-extrabold text-[#faf4ed] shadow-xl hover:bg-[#3d2a20] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e8be99] text-[11px] text-[#231812]">
            🎙️
          </span>
          <span>Asesor de Estudio</span>
        </button>
      )}
    </div>
  );
}
