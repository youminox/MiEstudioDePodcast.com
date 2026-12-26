export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miestudiodepodcast-chat";

export const OPEN_CHAT_EVENT = "medp-open-chat";
export const PREFILL_CONFIGURATOR_EVENT = "medp-prefill-configurator";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToConfigurator(preset?: {
  participants?: "1" | "2" | "3-4";
  space?: "home-untreated" | "dedicated-room" | "mobile-street";
  quality?: "audio-only" | "fhd-streaming" | "4k-cinema";
  tier?: "starter" | "prosumer" | "broadcast-pro";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_CONFIGURATOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("configurador-estudio");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/configurador/";
  }
}
