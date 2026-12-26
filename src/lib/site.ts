export const SITE_DOMAIN = "MiEstudioDePodcast.com";
export const SITE_NAME = "Mi Estudio de Podcast";
export const SITE_URL = "https://miestudiodepodcast.com";
export const SITE_TAGLINE =
  "Guía y Configurador de Estudios de Podcast, Entrevistas, Streaming y Videopodcast 4K";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-26";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "microfonos-podcast",
    name: "Micrófonos de Estudio, USB, XLR e Híbridos",
    shortName: "Micrófonos Podcast",
    icon: "🎙️",
    badge: "Shure SM7B · MV7+ · Røde PodMic USB · FIFINE AM8 · Elgato Wave",
    accent: "#C86D3B",
    description:
      "Análisis técnicos de micrófonos dinámicos XLR, híbridos USB/XLR con DSP y condensadores de estudio para grabar voz limpia en habitaciones sin tratar, además de técnica vocal y ganancia.",
    seoTitle: "Micrófonos para Podcast, Locución y Streaming (USB, XLR e Híbridos)",
    seoDescription:
      "Compara Shure SM7B, MV7+, Røde PodMic USB, FIFINE AM8, Maono PD400X, Elgato Wave:3 y Audio-Technica AT2020 con pruebas de rechazo de eco y guías de ganancia.",
  },
  {
    id: "microfonos-inalambricos-grabadoras",
    name: "Micrófonos Inalámbricos, Solapa y Grabadoras",
    shortName: "Inalámbricos y Grabadoras",
    icon: "📡",
    badge: "DJI Mic 2 · Røde Wireless PRO · Hollyland Lark · Zoom PodTrak",
    accent: "#B84A32",
    description:
      "Sistemas inalámbricos 2.4 GHz con grabación interna de 32 bits flotantes, micrófonos lavalier para entrevistas en calle y grabadoras multipista portátiles para podcast fuera del estudio.",
    seoTitle: "Micrófonos Inalámbricos de Solapa y Grabadoras Portátiles para Podcast",
    seoDescription:
      "Analizamos DJI Mic 2, Røde Wireless PRO, Hollyland Lark Max y M2, Zoom H4essential y PodTrak P4, junto a guías para entrevistas en exteriores e invitados remotos.",
  },
  {
    id: "interfaces-mezcladoras-audio",
    name: "Interfaces de Audio, Consolas y Previos",
    shortName: "Interfaces y Consolas",
    icon: "🎛️",
    badge: "RødeCaster Pro II · Duo · Focusrite Scarlett 4th Gen · Cloudlifter",
    accent: "#8E4B26",
    description:
      "Interfaces XLR de 1 a 4 canales, mesas de mezclas todo en uno para podcast con pads y Mix-Minus, y preamplificadores inline (+25 dB) para alimentar micrófonos dinámicos exigentes.",
    seoTitle: "Interfaces de Audio, Mesas de Mezclas y Preamplificadores para Podcast",
    seoDescription:
      "Compara RødeCaster Pro II y Duo, Focusrite Scarlett 2i2 4ª Gen, Vocaster Two, Elgato Wave XLR, Audient iD4 y Cloudlifter CL-1 con guías de Loopback y multipista.",
  },
  {
    id: "auriculares-monitorizacion",
    name: "Auriculares de Estudio y Monitorización",
    shortName: "Auriculares Estudio",
    icon: "🎧",
    badge: "ATH-M50x · Beyerdynamic DT 770 Pro · Sony MDR-7506 · Røde NTH-100",
    accent: "#6B4532",
    description:
      "Auriculares cerrados de monitorización plana sin fugas al micrófono, amplificadores de 4 salidas para mesas de invitados, monitores activos compactos y guías de masterización LUFS.",
    seoTitle: "Auriculares Cerrados de Estudio y Monitorización para Podcast",
    seoDescription:
      "Analizamos Audio-Technica ATH-M50x y M40x, Beyerdynamic DT 770 Pro (80 Ω), Sony MDR-7506, Sennheiser HD 280 Pro y Røde NTH-100 para grabar y editar sin fatiga.",
  },
  {
    id: "camaras-capturadoras-videopodcast",
    name: "Cámaras 4K, Webcams y Capturadoras Vídeo",
    shortName: "Cámaras y Vídeo 4K",
    icon: "🎥",
    badge: "Sony ZV-E10 II · A6700 · Canon R50 · Elgato Cam Link · ATEM Mini",
    accent: "#A4532A",
    description:
      "Cámaras sin espejo 4K sin límite de grabación ni sobrecalentamiento, webcams 4K con enfoque IA, tarjetas capturadoras HDMI limpio, switchers multicámara y configuración de OBS Studio.",
    seoTitle: "Cámaras 4K, Webcams y Capturadoras HDMI para Videopodcast y Streaming",
    seoDescription:
      "Compara Sony ZV-E10 II, A6400, A6700, DJI Osmo Pocket 3, Elgato Facecam MK.2, Logitech MX Brio, OBSBOT Tiny 2, Cam Link 4K y ATEM Mini Pro.",
  },
  {
    id: "iluminacion-estudio-podcast",
    name: "Iluminación LED, Softboxes y Escenografía",
    shortName: "Iluminación LED",
    icon: "💡",
    badge: "Elgato Key Light · Amaran 60d/100x S · Godox SL60IID · Logitech Litra",
    accent: "#C68834",
    description:
      "Focos COB silenciosos con montura Bowens, paneles LED planos de escritorio para cuartos pequeños, luces RGB prácticas para fondos con profundidad y esquemas sin reflejos en gafas.",
    seoTitle: "Iluminación LED, Focos COB y Softboxes para Videopodcast en Casa",
    seoDescription:
      "Analizamos Elgato Key Light, Amaran 60d S y 100x S, Godox SL60IID, Neewer MS60B y Logitech Litra Beam LX, junto a esquemas de 3 puntos y control de flickering.",
  },
  {
    id: "brazos-tripodes-accesorios",
    name: "Brazos Articulados, Trípodes y Control Stream",
    shortName: "Brazos y Accesorios",
    icon: "🦾",
    badge: "Røde PSA1+ · Elgato Wave Arm LP · Stream Deck + · Teleprompters",
    accent: "#7A4C36",
    description:
      "Brazos de perfil bajo que despejan la cámara, trípodes de mesa, teleprompters para leer guiones con naturalidad, botoneras Stream Deck, filtros antipop y alimentación continua.",
    seoTitle: "Brazos de Micrófono, Trípodes, Teleprompters y Stream Deck para Podcast",
    seoDescription:
      "Compara Røde PSA1+, Elgato Wave Mic Arm LP, Stream Deck MK.2 y Plus, Elgato Prompter, soportes de cámara y guías de ergonomía y gestión de cables.",
  },
  {
    id: "acustica-kits-produccion",
    name: "Acústica, Kits Completos y Producción",
    shortName: "Acústica y Producción",
    icon: "🎚️",
    badge: "Paneles Acústicos · Kits 1–4 Voces · Spotify Video · YouTube · IA",
    accent: "#4E3426",
    description:
      "Paneles acústicos, trampas de graves, kits completos listos para grabar, y las guías en tendencia de Google sobre cómo eliminar el eco, editar con IA, subir a Spotify/YouTube y monetizar.",
    seoTitle: "Acondicionamiento Acústico, Kits de Estudio, Edición y Distribución de Podcast",
    seoDescription:
      "Aprende a quitar el eco sin obras, elige kits completos de podcast en Amazon, domina Spotify for Creators, YouTube Podcasts, edición rápida y monetización real.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
