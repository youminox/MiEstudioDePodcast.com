export type ParticipantsOption = "1" | "2" | "3-4";
export type SpaceOption = "home-untreated" | "dedicated-room" | "mobile-street";
export type QualityOption = "audio-only" | "fhd-streaming" | "4k-cinema";
export type BudgetTierOption = "starter" | "prosumer" | "broadcast-pro";

export interface GearItem {
  id: string;
  role: "audio" | "interface" | "monitoring" | "video" | "lighting" | "accessories";
  roleLabel: string;
  name: string;
  brand: string;
  unitPriceEUR: number;
  unitPriceUSD: number;
  quantity: number;
  reason: string;
  queryES: string;
  queryUS: string;
  reviewSlug?: string;
}

export interface StudioRecommendation {
  summaryTitle: string;
  summaryText: string;
  items: GearItem[];
  totalEUR: number;
  totalUSD: number;
  gainNeededDb: string;
  xlrInputsUsed: number;
  compatibilityNotes: string[];
  breakdownPct: {
    label: string;
    pct: number;
    amountEUR: number;
    amountUSD: number;
  }[];
}

export const PARTICIPANT_OPTIONS: {
  id: ParticipantsOption;
  label: string;
  sub: string;
  count: number;
}[] = [
  { id: "1", label: "1 persona", sub: "Solitario / Streamer / Voz en off", count: 1 },
  { id: "2", label: "2 personas", sub: "Entrevista cara a cara o dúo", count: 2 },
  { id: "3-4", label: "3 a 4 personas", sub: "Mesa redonda / Tertulia", count: 4 },
];

export const SPACE_OPTIONS: {
  id: SpaceOption;
  label: string;
  sub: string;
}[] = [
  {
    id: "home-untreated",
    label: "Habitación sin tratar",
    sub: "Paredes lisas con eco natural (prioriza micros dinámicos)",
  },
  {
    id: "dedicated-room",
    label: "Despacho / Estudio fijo",
    sub: "Espacio dedicado con muebles, cortinas o paneles acústicos",
  },
  {
    id: "mobile-street",
    label: "Móvil / Exteriores",
    sub: "Entrevistas fuera de casa, viajes o locaciones cambiantes",
  },
];

export const QUALITY_OPTIONS: {
  id: QualityOption;
  label: string;
  sub: string;
}[] = [
  { id: "audio-only", label: "Solo Audio Broadcast", sub: "Spotify, Apple Podcasts, Ivoox" },
  { id: "fhd-streaming", label: "Videopodcast Full HD", sub: "YouTube, Twitch, entrevistas ágiles" },
  { id: "4k-cinema", label: "Videopodcast 4K Cine", sub: "Mirrorless + HDMI limpio + Softbox" },
];

export const TIER_OPTIONS: {
  id: BudgetTierOption;
  label: string;
  sub: string;
}[] = [
  { id: "starter", label: "Iniciación inteligente", sub: "Máximo rendimiento por euro/dólar" },
  { id: "prosumer", label: "Creador Prosumer", sub: "Calidad profesional equilibrada" },
  { id: "broadcast-pro", label: "Estudio Broadcast Pro", sub: "Estándar de radio y YouTube top" },
];

export function calculateStudioSetup(config: {
  participants: ParticipantsOption;
  space: SpaceOption;
  quality: QualityOption;
  tier: BudgetTierOption;
}): StudioRecommendation {
  const { participants, space, quality, tier } = config;
  const voices = participants === "1" ? 1 : participants === "2" ? 2 : 4;
  const items: GearItem[] = [];
  const compatibilityNotes: string[] = [];
  let gainNeededDb = "45–55 dB (estándar)";
  let xlrInputsUsed = voices;

  // 1. MICROPHONES
  if (space === "mobile-street") {
    xlrInputsUsed = voices === 4 ? 4 : 0;
    if (tier === "starter") {
      items.push({
        id: "mic-mobile-starter",
        role: "audio",
        roleLabel: "Micrófono Inalámbrico",
        name: voices <= 2 ? "Hollyland Lark M2 (Combo 2 TX)" : "Zoom PodTrak P4 + 4x Samson Q2U",
        brand: voices <= 2 ? "Hollyland" : "Samson",
        unitPriceEUR: voices <= 2 ? 139 : 79,
        unitPriceUSD: voices <= 2 ? 139 : 69,
        quantity: voices <= 2 ? 1 : 4,
        reason:
          voices <= 2
            ? "Ultraligero de 9 g con cancelación ambiental y conexión directa a móvil o cámara."
            : "Para 3–4 voces en exteriores conviene grabación autónoma con dinámicos resistentes.",
        queryES: voices <= 2 ? "Hollyland Lark M2 combo" : "Samson Q2U microfono dinamico",
        queryUS: voices <= 2 ? "Hollyland Lark M2 combo" : "Samson Q2U microphone",
        reviewSlug: voices <= 2 ? "hollyland-lark-m2" : "samson-q2u",
      });
    } else if (tier === "prosumer") {
      items.push({
        id: "mic-mobile-prosumer",
        role: "audio",
        roleLabel: "Sistema Inalámbrico",
        name: "DJI Mic 2 (2 TX + 1 RX + Estuche)",
        brand: "DJI",
        unitPriceEUR: 349,
        unitPriceUSD: 349,
        quantity: voices === 4 ? 2 : 1,
        reason:
          "Grabación interna 32-bit float a prueba de saturaciones y cancelación inteligente en calle.",
        queryES: "DJI Mic 2 2 TX 1 RX",
        queryUS: "DJI Mic 2 2 TX 1 RX",
        reviewSlug: "dji-mic-2",
      });
      compatibilityNotes.push(
        "El sistema 32-bit float graba una pista interna en cada transmisor: incluso si un invitado grita en exteriores, el audio es recuperable."
      );
    } else {
      items.push({
        id: "mic-mobile-pro",
        role: "audio",
        roleLabel: "Inalámbrico Broadcast",
        name: "Røde Wireless PRO (32-bit float + Timecode)",
        brand: "Røde",
        unitPriceEUR: 399,
        unitPriceUSD: 399,
        quantity: voices === 4 ? 2 : 1,
        reason:
          "Incluye 2 lavaliers Lavalier II, GainAssist automático y código de tiempo (Timecode) para multicámara.",
        queryES: "Rode Wireless PRO",
        queryUS: "Rode Wireless PRO",
        reviewSlug: "rode-wireless-pro",
      });
      compatibilityNotes.push(
        "Con Røde Wireless PRO puedes sincronizar vídeo y audio de varias cámaras mediante Timecode sin claqueta manual."
      );
    }
  } else {
    // Desk / studio microphones
    if (tier === "starter") {
      if (voices === 1) {
        xlrInputsUsed = 0;
        items.push({
          id: "mic-starter-1",
          role: "audio",
          roleLabel: "Micrófono Híbrido USB/XLR",
          name: "FIFINE AmpliGame AM8",
          brand: "FIFINE",
          unitPriceEUR: 59,
          unitPriceUSD: 55,
          quantity: 1,
          reason:
            "Micrófono dinámico económico con doble salida USB-C y XLR: rechaza el eco de una habitación casera desde el primer día.",
          queryES: "FIFINE AmpliGame AM8 microfono dinamico",
          queryUS: "FIFINE AmpliGame AM8 dynamic microphone",
          reviewSlug: "fifine-ampligame-am8",
        });
        compatibilityNotes.push(
          "Al conectar el FIFINE AM8 por USB-C no necesitas interfaz externa al empezar, pero su puerto XLR te permite escalar a una consola luego."
        );
      } else {
        items.push({
          id: "mic-starter-multi",
          role: "audio",
          roleLabel: "Micrófonos Dinámicos XLR",
          name: "Røde PodMic (Dinámico XLR)",
          brand: "Røde",
          unitPriceEUR: 99,
          unitPriceUSD: 99,
          quantity: voices,
          reason:
            "Chasis totalmente metálico, filtro antipop interno y patrón cardioide cerrado que reduce el cruce de voces entre invitados.",
          queryES: "Rode PodMic microfono dinamico XLR",
          queryUS: "Rode PodMic dynamic XLR microphone",
          reviewSlug: "rode-podmic",
        });
        gainNeededDb = "58–62 dB (requiere previo con buena ganancia)";
      }
    } else if (tier === "prosumer") {
      if (voices === 1) {
        xlrInputsUsed = 0;
        items.push({
          id: "mic-prosumer-1",
          role: "audio",
          roleLabel: "Micrófono Híbrido USB/XLR",
          name: space === "dedicated-room" ? "Røde PodMic USB" : "Shure MV7+",
          brand: space === "dedicated-room" ? "Røde" : "Shure",
          unitPriceEUR: space === "dedicated-room" ? 215 : 299,
          unitPriceUSD: space === "dedicated-room" ? 199 : 279,
          quantity: 1,
          reason:
            space === "dedicated-room"
              ? "DSP APHEX integrado (compresor, Aural Exciter y puerta de ruido) por USB-C más salida XLR profesional."
              : "Auto Level Mode, Denoiser en tiempo real y Digital Popper Stopper diseñados específicamente para cuartos sin tratar.",
          queryES: space === "dedicated-room" ? "Rode PodMic USB" : "Shure MV7+ microfono",
          queryUS: space === "dedicated-room" ? "Rode PodMic USB" : "Shure MV7+ podcast microphone",
          reviewSlug: space === "dedicated-room" ? "rode-podmic-usb" : "shure-mv7-plus",
        });
      } else {
        items.push({
          id: "mic-prosumer-multi",
          role: "audio",
          roleLabel: "Micrófonos Dinámicos XLR",
          name: "Shure MV7X (XLR Broadcast)",
          brand: "Shure",
          unitPriceEUR: 185,
          unitPriceUSD: 179,
          quantity: voices,
          reason:
            "Tecnología de aislamiento de voz Shure en versión XLR pura, ideal para entrevistas multipista limpias.",
          queryES: "Shure MV7X microfono podcast XLR",
          queryUS: "Shure MV7X XLR podcast microphone",
          reviewSlug: "shure-mv7x",
        });
        gainNeededDb = "55–60 dB limpios";
      }
    } else {
      // Broadcast Pro
      items.push({
        id: "mic-pro",
        role: "audio",
        roleLabel: "Micrófono Broadcast Referencia",
        name: "Shure SM7dB (Previo activo +28 dB integrado)",
        brand: "Shure",
        unitPriceEUR: 519,
        unitPriceUSD: 499,
        quantity: voices,
        reason:
          "El sonido icónico del SM7B con preamplificador integrado diseñado por Shure: elimina la necesidad de comprar Cloudlifter externos.",
        queryES: "Shure SM7dB microfono dinamico",
        queryUS: "Shure SM7dB active dynamic microphone",
        reviewSlug: "shure-sm7db",
      });
      gainNeededDb = "+28 dB activos integrados (requiere +48V Phantom)";
      compatibilityNotes.push(
        "El Shure SM7dB incluye previo activo propio alimentado por Phantom +48V, ahorrando ~160 €/$ por canal en activadores externos."
      );
    }
  }

  // 2. INTERFACE / MIXER / RECORDER
  if (space === "mobile-street") {
    items.push({
      id: "rec-mobile",
      role: "interface",
      roleLabel: "Grabadora Portátil Multipista",
      name: tier === "starter" ? "Zoom PodTrak P4" : "Zoom H6essential (32-bit float)",
      brand: "Zoom",
      unitPriceEUR: tier === "starter" ? 179 : 319,
      unitPriceUSD: tier === "starter" ? 149 : 299,
      quantity: 1,
      reason:
        tier === "starter"
          ? "4 entradas XLR, 4 salidas de auriculares independientes y funcionamiento con pilas AA o powerbank USB."
          : "Grabación autónoma de 6 pistas en 32 bits flotantes sin ajustar ganancia y modo interfaz USB-C.",
      queryES: tier === "starter" ? "Zoom PodTrak P4" : "Zoom H6essential grabadora",
      queryUS: tier === "starter" ? "Zoom PodTrak P4" : "Zoom H6essential recorder",
      reviewSlug: tier === "starter" ? "zoom-podtrak-p4" : "zoom-h6essential",
    });
  } else if (xlrInputsUsed > 0) {
    if (voices <= 2) {
      if (tier === "starter") {
        items.push({
          id: "int-2ch-starter",
          role: "interface",
          roleLabel: "Interfaz de Audio 2 XLR",
          name: "Focusrite Vocaster Two",
          brand: "Focusrite",
          unitPriceEUR: 159,
          unitPriceUSD: 149,
          quantity: 1,
          reason:
            "70 dB de ganancia limpia (mueve el Røde PodMic sin Cloudlifter), Auto Gain, Loopback y 2 salidas de auriculares.",
          queryES: "Focusrite Vocaster Two interfaz podcast",
          queryUS: "Focusrite Vocaster Two podcast interface",
          reviewSlug: "focusrite-vocaster-two",
        });
      } else if (tier === "prosumer") {
        items.push({
          id: "int-2ch-prosumer",
          role: "interface",
          roleLabel: "Interfaz 2 XLR Referencia",
          name: "Focusrite Scarlett 2i2 (4ª Generación)",
          brand: "Focusrite",
          unitPriceEUR: 199,
          unitPriceUSD: 199,
          quantity: 1,
          reason:
            "Previos de 69 dB con ruido ultrabajo, Clip Safe, Auto Gain y Loopback nativo para llamadas y directos.",
          queryES: "Focusrite Scarlett 2i2 4th Gen",
          queryUS: "Focusrite Scarlett 2i2 4th Gen",
          reviewSlug: "focusrite-scarlett-2i2-4th-gen",
        });
      } else {
        items.push({
          id: "int-2ch-pro",
          role: "interface",
          roleLabel: "Consola de Producción Todo en Uno",
          name: "RødeCaster Duo",
          brand: "Røde",
          unitPriceEUR: 499,
          unitPriceUSD: 499,
          quantity: 1,
          reason:
            "Previos Revolution de 76 dB ultralimpos, procesamiento APHEX, pads SMART, doble USB-C y receptor inalámbrico integrado.",
          queryES: "RodeCaster Duo consola podcast",
          queryUS: "RodeCaster Duo audio production studio",
          reviewSlug: "rodecaster-duo",
        });
      }
    } else {
      // 3-4 voices
      if (tier === "starter") {
        items.push({
          id: "int-4ch-starter",
          role: "interface",
          roleLabel: "Grabadora / Interfaz 4 XLR",
          name: "Zoom PodTrak P4",
          brand: "Zoom",
          unitPriceEUR: 179,
          unitPriceUSD: 149,
          quantity: 1,
          reason:
            "La forma más económica y fiable de conectar 4 micrófonos XLR con 4 salidas de auriculares dedicadas y Mix-Minus.",
          queryES: "Zoom PodTrak P4 grabadora podcast",
          queryUS: "Zoom PodTrak P4 podcast recorder",
          reviewSlug: "zoom-podtrak-p4",
        });
      } else {
        items.push({
          id: "int-4ch-pro",
          role: "interface",
          roleLabel: "Consola Broadcast 4 XLR",
          name: "RødeCaster Pro II",
          brand: "Røde",
          unitPriceEUR: 699,
          unitPriceUSD: 699,
          quantity: 1,
          reason:
            "4 previos Revolution de 76 dB, 4 salidas de auriculares, grabación multipista a microSD/USB y efectos en tiempo real.",
          queryES: "RodeCaster Pro II consola podcast",
          queryUS: "RodeCaster Pro II podcast console",
          reviewSlug: "rodecaster-pro-ii",
        });
      }
    }
  } else {
    compatibilityNotes.push(
      "Tu configuración usa conexión USB-C directa (con salida de auriculares en el propio micrófono): 0 €/$ gastados en interfaz externa."
    );
  }

  // 3. MONITORING HEADPHONES
  if (tier === "starter") {
    items.push({
      id: "hp-starter",
      role: "monitoring",
      roleLabel: "Auriculares Cerrados de Estudio",
      name: "Audio-Technica ATH-M20x",
      brand: "Audio-Technica",
      unitPriceEUR: 49,
      unitPriceUSD: 49,
      quantity: voices,
      reason:
        "Diseño cerrado circumaural que evita que el sonido de los auriculares se cuele en el micrófono al grabar.",
      queryES: "Audio-Technica ATH-M20x auriculares estudio",
      queryUS: "Audio-Technica ATH-M20x studio headphones",
      reviewSlug: "audio-technica-ath-m20x",
    });
  } else if (tier === "prosumer") {
    items.push({
      id: "hp-prosumer",
      role: "monitoring",
      roleLabel: "Auriculares Monitorización",
      name: "Sony MDR-7506",
      brand: "Sony",
      unitPriceEUR: 99,
      unitPriceUSD: 99,
      quantity: voices,
      reason:
        "Estándar histórico en radio y televisión por su precisión en medios vocales y durabilidad plegable.",
      queryES: "Sony MDR-7506 auriculares profesionales",
      queryUS: "Sony MDR-7506 studio headphones",
      reviewSlug: "sony-mdr-7506",
    });
  } else {
    items.push({
      id: "hp-pro",
      role: "monitoring",
      roleLabel: "Auriculares Referencia Estudio",
      name: "Beyerdynamic DT 770 Pro (80 Ohmios)",
      brand: "Beyerdynamic",
      unitPriceEUR: 149,
      unitPriceUSD: 159,
      quantity: voices,
      reason:
        "Almohadillas de terciopelo comodísimas para sesiones de 3 horas y aislamiento acústico de estudio profesional.",
      queryES: "Beyerdynamic DT 770 Pro 80 Ohm",
      queryUS: "Beyerdynamic DT 770 Pro 80 Ohm",
      reviewSlug: "beyerdynamic-dt-770-pro",
    });
  }

  // 4. VIDEO (FHD / 4K)
  if (quality === "fhd-streaming") {
    const camCount = voices >= 2 ? 2 : 1;
    if (tier === "starter") {
      items.push({
        id: "vid-fhd-starter",
        role: "video",
        roleLabel: "Webcam Full HD / 4K",
        name: "Logitech StreamCam / Elgato Facecam MK.2",
        brand: "Elgato",
        unitPriceEUR: 149,
        unitPriceUSD: 149,
        quantity: 1,
        reason:
          "Sensor Sony STARVIS 1080p60 sin compresión y control manual de ISO/obturación vía Camera Hub.",
        queryES: "Elgato Facecam MK.2",
        queryUS: "Elgato Facecam MK.2",
        reviewSlug: "elgato-facecam-mk2",
      });
    } else {
      items.push({
        id: "vid-fhd-pro",
        role: "video",
        roleLabel: "Webcam 4K con Seguimiento IA",
        name: tier === "prosumer" ? "Logitech MX Brio 4K" : "OBSBOT Tiny 2 (4K Gimbal IA)",
        brand: tier === "prosumer" ? "Logitech" : "OBSBOT",
        unitPriceEUR: tier === "prosumer" ? 199 : 329,
        unitPriceUSD: tier === "prosumer" ? 199 : 329,
        quantity: camCount,
        reason:
          tier === "prosumer"
            ? "Gran sensor 4K con excelente desempeño en interiores y perfil natural para entrevistas y YouTube."
            : "Sensor 1/1.5\" con reencuadre inteligente motorizado ideal para planos dinámicos sin operador de cámara.",
        queryES: tier === "prosumer" ? "Logitech MX Brio 4K" : "OBSBOT Tiny 2 4K",
        queryUS: tier === "prosumer" ? "Logitech MX Brio 4K" : "OBSBOT Tiny 2 4K",
        reviewSlug: tier === "prosumer" ? "logitech-mx-brio" : "obsbot-tiny-2",
      });
    }
  } else if (quality === "4k-cinema") {
    const camCount = voices === 1 ? 1 : voices === 2 ? 2 : 3;
    const camModel =
      tier === "starter"
        ? {
            name: "Sony ZV-E10 (con lente 16-50mm)",
            brand: "Sony",
            eur: 679,
            usd: 698,
            slug: "sony-zv-e10",
            q: "Sony ZV-E10 kit 16-50mm",
          }
        : tier === "prosumer"
          ? {
              name: "Sony ZV-E10 II (4K60 10-bit)",
              brand: "Sony",
              eur: 1099,
              usd: 1098,
              slug: "sony-zv-e10-ii",
              q: "Sony ZV-E10 II",
            }
          : {
              name: "Sony Alpha A6700 + Sigma 16mm f/1.4",
              brand: "Sony",
              eur: 1849,
              usd: 1798,
              slug: "sony-alpha-a6700",
              q: "Sony Alpha A6700 camara",
            };

    items.push({
      id: "vid-4k-cam",
      role: "video",
      roleLabel: camCount > 1 ? `Cámaras 4K (${camCount} planos)` : "Cámara Mirrorless 4K",
      name: camModel.name,
      brand: camModel.brand,
      unitPriceEUR: camModel.eur,
      unitPriceUSD: camModel.usd,
      quantity: camCount,
      reason:
        "Enfoque automático al ojo líder de la industria, salida Clean HDMI real y reencuadre 4K limpio para Reels/Shorts.",
      queryES: camModel.q,
      queryUS: camModel.q,
      reviewSlug: camModel.slug,
    });

    items.push({
      id: "vid-4k-capture",
      role: "video",
      roleLabel: camCount > 1 ? "Switcher Multicámara HDMI" : "Capturadora HDMI 4K",
      name: camCount > 1 ? "Blackmagic ATEM Mini Pro" : "Elgato Cam Link 4K",
      brand: camCount > 1 ? "Blackmagic Design" : "Elgato",
      unitPriceEUR: camCount > 1 ? 315 : 109,
      unitPriceUSD: camCount > 1 ? 295 : 99,
      quantity: 1,
      reason:
        camCount > 1
          ? "Conmuta en tiempo real hasta 4 cámaras HDMI sin sobrecargar tu PC y graba directo a SSD USB-C."
          : "Convierte la salida HDMI limpia de tu cámara Sony en una fuente 4K sin compresión para OBS y Riverside.",
      queryES: camCount > 1 ? "Blackmagic ATEM Mini Pro" : "Elgato Cam Link 4K",
      queryUS: camCount > 1 ? "Blackmagic ATEM Mini Pro" : "Elgato Cam Link 4K",
      reviewSlug: camCount > 1 ? "blackmagic-atem-mini-pro" : "elgato-cam-link-4k",
    });

    compatibilityNotes.push(
      `En grabaciones 4K de más de 45 min activa la temperatura de apagado en "Alta" en tu Sony y añade alimentación continua (Dummy Battery o USB-C PD).`
    );
  }

  // 5. LIGHTING (for any video format)
  if (quality !== "audio-only") {
    if (tier === "starter") {
      items.push({
        id: "light-starter",
        role: "lighting",
        roleLabel: "Iluminación LED Suave",
        name: "Logitech Litra Glow / Neewer Panel LED Bi-Color",
        brand: "Logitech",
        unitPriceEUR: 69,
        unitPriceUSD: 59,
        quantity: voices >= 2 ? 2 : 1,
        reason:
          "Difusor sin marco que suaviza sombras faciales sin deslumbrar en escritorios pequeños.",
        queryES: "Logitech Litra Glow luz streaming",
        queryUS: "Logitech Litra Glow streaming light",
        reviewSlug: "logitech-litra-glow",
      });
    } else if (tier === "prosumer") {
      items.push({
        id: "light-prosumer",
        role: "lighting",
        roleLabel: "Panel LED de Estudio",
        name: "Elgato Key Light Air",
        brand: "Elgato",
        unitPriceEUR: 129,
        unitPriceUSD: 129,
        quantity: voices >= 2 ? 2 : 1,
        reason:
          "Iluminación perimetral indirecta de 1.400 lúmenes controlable por Wi-Fi desde PC, Mac o Stream Deck.",
        queryES: "Elgato Key Light Air",
        queryUS: "Elgato Key Light Air",
        reviewSlug: "elgato-key-light-air",
      });
    } else {
      items.push({
        id: "light-pro",
        role: "lighting",
        roleLabel: "Foco COB + Softbox Parabólico",
        name: "Amaran 100x S Bi-Color + Softbox Bowens",
        brand: "Amaran",
        unitPriceEUR: 299,
        unitPriceUSD: 299,
        quantity: voices >= 2 ? 2 : 1,
        reason:
          "CRI 95+ y TLCI 97+ para tonos de piel cinematográficos con ventilador ultrasilencioso apto para micrófonos.",
        queryES: "Amaran 100x S foco LED",
        queryUS: "Amaran 100x S bi-color LED light",
        reviewSlug: "amaran-100x-s",
      });
    }
  }

  // 6. ACCESSORIES & ACOUSTICS
  if (space !== "mobile-street") {
    items.push({
      id: "arm-desk",
      role: "accessories",
      roleLabel: "Brazo Articulado",
      name:
        tier === "starter"
          ? "FIFINE BM88 (Perfil Bajo)"
          : quality !== "audio-only"
            ? "Elgato Wave Mic Arm LP (Perfil Bajo)"
            : "Røde PSA1+ (Brazo Broadcast)",
      brand: tier === "starter" ? "FIFINE" : quality !== "audio-only" ? "Elgato" : "Røde",
      unitPriceEUR: tier === "starter" ? 49 : quality !== "audio-only" ? 99 : 119,
      unitPriceUSD: tier === "starter" ? 49 : quality !== "audio-only" ? 99 : 129,
      quantity: voices,
      reason:
        quality !== "audio-only"
          ? "El perfil bajo cruza por debajo de la línea de los hombros para no tapar tu cara en cámara."
          : "Aísla vibraciones de mesa y teclado manteniendo la cápsula fija a 8–10 cm de la boca.",
      queryES:
        tier === "starter"
          ? "FIFINE BM88 brazo perfil bajo"
          : quality !== "audio-only"
            ? "Elgato Wave Mic Arm LP"
            : "Rode PSA1+ brazo microfono",
      queryUS:
        tier === "starter"
          ? "FIFINE BM88 low profile boom arm"
          : quality !== "audio-only"
            ? "Elgato Wave Mic Arm LP"
            : "Rode PSA1+ boom arm",
      reviewSlug:
        quality !== "audio-only" && tier !== "starter"
          ? "elgato-wave-mic-arm-lp"
          : tier !== "starter"
            ? "rode-psa1-plus"
            : "brazos-microfono-perfil-bajo",
    });

    if (space === "home-untreated") {
      items.push({
        id: "acoustics-pack",
        role: "accessories",
        roleLabel: "Tratamiento Acústico",
        name: "Pack 12 Paneles Acústicos Alta Densidad (30×30 cm)",
        brand: "Varios (Amazon)",
        unitPriceEUR: 45,
        unitPriceUSD: 42,
        quantity: 1,
        reason:
          "Colocados en los puntos de primera reflexión detrás del monitor y paredes laterales cortan el eco metálico.",
        queryES: "paneles acusticos alta densidad estudio grabacion",
        queryUS: "high density acoustic panels podcast studio",
        reviewSlug: "mejores-paneles-acusticos-estudio-podcast",
      });
      compatibilityNotes.push(
        "En una habitación sin tratar, mantén el micrófono dinámico a 8–10 cm de tu boca y añade alfombra + cortinas gruesas antes de llenar paredes de espuma."
      );
    }

    if (tier === "broadcast-pro" && quality !== "audio-only") {
      items.push({
        id: "control-deck",
        role: "accessories",
        roleLabel: "Controlador de Producción",
        name: "Elgato Stream Deck +",
        brand: "Elgato",
        unitPriceEUR: 199,
        unitPriceUSD: 199,
        quantity: 1,
        reason:
          "8 teclas LCD y 4 diales táctiles para cambiar escenas en OBS, mutear pistas y lanzar cortinillas en directo.",
        queryES: "Elgato Stream Deck Plus",
        queryUS: "Elgato Stream Deck Plus",
        reviewSlug: "elgato-stream-deck-plus",
      });
    }
  }

  // Totals & Breakdown
  const totalEUR = items.reduce((s, it) => s + it.unitPriceEUR * it.quantity, 0);
  const totalUSD = items.reduce((s, it) => s + it.unitPriceUSD * it.quantity, 0);

  const buckets: Record<string, { label: string; eur: number; usd: number }> = {
    audio: { label: "Micrófonos y Audio", eur: 0, usd: 0 },
    interface: { label: "Interfaz / Consola", eur: 0, usd: 0 },
    monitoring: { label: "Auriculares", eur: 0, usd: 0 },
    video: { label: "Cámaras y Captura", eur: 0, usd: 0 },
    lighting: { label: "Iluminación LED", eur: 0, usd: 0 },
    accessories: { label: "Brazos y Acústica", eur: 0, usd: 0 },
  };
  for (const it of items) {
    buckets[it.role].eur += it.unitPriceEUR * it.quantity;
    buckets[it.role].usd += it.unitPriceUSD * it.quantity;
  }

  const breakdownPct = Object.values(buckets)
    .filter((b) => b.eur > 0)
    .map((b) => ({
      label: b.label,
      pct: Math.round((b.eur / Math.max(1, totalEUR)) * 100),
      amountEUR: b.eur,
      amountUSD: b.usd,
    }));

  const labelVoices = voices === 1 ? "1 voz" : voices === 2 ? "2 voces" : "3–4 voces";
  const labelQuality =
    quality === "audio-only"
      ? "Solo Audio Broadcast"
      : quality === "fhd-streaming"
        ? "Videopodcast Full HD"
        : "Videopodcast 4K Multicámara";

  return {
    summaryTitle: `Estudio ${labelQuality} para ${labelVoices}`,
    summaryText: `Configuración equilibrada con equipos reales verificados en Amazon España y USA/Latam, pensada para obtener voz limpia y cero cuellos de botella en ${
      space === "home-untreated"
        ? "una habitación doméstica sin tratar"
        : space === "dedicated-room"
          ? "un estudio o despacho dedicado"
          : "grabaciones móviles y entrevistas en exteriores"
    }.`,
    items,
    totalEUR,
    totalUSD,
    gainNeededDb,
    xlrInputsUsed,
    compatibilityNotes,
    breakdownPct,
  };
}
