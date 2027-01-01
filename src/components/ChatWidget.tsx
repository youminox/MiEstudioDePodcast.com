"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtES } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  title: string;
  badge?: string;
  category?: string;
  asin?: string | null;
  image_url?: string | null;
  detail_page_url: string;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  is_out_of_stock?: boolean;
  live?: boolean;
  region?: AmazonStoreRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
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
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("medp-region-change", onRegionChange);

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
    return () => {
      window.removeEventListener("medp-region-change", onRegionChange);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackChatProductClick(product: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: product.asin || "chat-product",
        article_title: product.title,
        category: product.category || product.badge || "chat-amazon-product",
        target_url: product.detail_page_url,
        page_url: window.location.href,
      });
      if (typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        if (navigator.sendBeacon(CHAT_ENDPOINT, blob)) return;
      }
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    const activeRegion = detectUserAmazonRegion();
    setRegion(activeRegion);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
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
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#231812]/15 bg-white shadow-2xl">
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
                  En línea · {region === "ES" ? "Amazon España" : "Amazon USA/Latam"}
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
            {messages.map((m, idx) => {
              const products = m.recommended_products || [];
              const liveTimestamp = products.find(
                (p) => (p.region || region) === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;
              const formattedTime = liveTimestamp ? formatFetchedAtES(liveTimestamp) : null;

              return (
                <div key={idx} className="space-y-2">
                  <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#231812] text-[#faf4ed]"
                          : "border border-[#e5d2c0] bg-white text-[#231812] shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {products.map((prod, pIdx) => {
                        const prodRegion = prod.region || region;
                        const showLivePrice =
                          prodRegion === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display) &&
                          !prod.is_out_of_stock;

                        return (
                          <div
                            key={`${prod.asin || prod.title}-${pIdx}`}
                            className="flex items-center gap-2.5 rounded-2xl border border-[#e5d2c0] bg-white p-2.5 shadow-xs"
                          >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#f0e2d4] bg-white p-1">
                              {prod.image_url ? (
                                <img
                                  src={prod.image_url}
                                  alt={prod.title}
                                  loading="lazy"
                                  className="h-full w-full object-contain"
                                />
                              ) : (
                                <span className="text-lg">🎙️</span>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1">
                                {prod.badge && (
                                  <span className="rounded-full bg-[#e8be99]/55 px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#231812]">
                                    {prod.badge}
                                  </span>
                                )}
                                {prodRegion === "ES" &&
                                  prod.live &&
                                  prod.in_stock &&
                                  !prod.is_out_of_stock && (
                                    <span className="font-mono text-[9px] font-extrabold text-emerald-700">
                                      ✓ En stock
                                    </span>
                                  )}
                                {prodRegion === "ES" && prod.live && prod.is_out_of_stock && (
                                  <span className="font-mono text-[9px] font-extrabold text-amber-800">
                                    Sin stock
                                  </span>
                                )}
                              </div>

                              <p className="mt-0.5 line-clamp-2 font-display text-[11px] font-black leading-tight text-[#231812]">
                                {prod.title}
                              </p>

                              {showLivePrice && (
                                <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                                  <span className="font-display text-sm font-black text-[#231812]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !== prod.price_display && (
                                      <span className="font-mono text-[10px] text-[#785c4c] line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {typeof prod.savings_percentage === "number" &&
                                    prod.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                </div>
                              )}

                              <a
                                href={prod.detail_page_url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackChatProductClick(prod)}
                                className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#231812] px-2.5 py-1 text-[10px] font-extrabold text-[#faf4ed] hover:bg-[#3d2a20]"
                              >
                                <span>
                                  {showLivePrice
                                    ? "Ver en Amazon.es"
                                    : prodRegion === "ES"
                                      ? "Ver precio en Amazon.es"
                                      : "Ver en Amazon"}
                                </span>
                                <span>→</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                      {formattedTime && (
                        <p className="px-1 text-[9px] text-[#785c4c]">
                          Precios Amazon.es consultados el {formattedTime}. Pueden variar.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e5d2c0] bg-white px-3.5 py-2 text-[#785c4c]">
                  Analizando equipos y disponibilidad en Amazon...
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

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e5d2c0] bg-white p-2.5"
          >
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
