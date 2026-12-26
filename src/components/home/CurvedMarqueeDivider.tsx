const MARQUEE_ITEMS = [
  "RØDE PODMIC & RODECASTER",
  "SHURE SM7B & MV7+",
  "FOCUSRITE SCARLETT 4TH GEN",
  "SONY ALPHA ZV-E10 II",
  "ELGATO WAVE & STREAM DECK",
  "DJI MIC 2 · 32-BIT FLOAT",
  "HOLLYLAND LARK MAX",
  "FIFINE AM8 & K688",
  "LOGITECH MX BRIO & LITRA",
  "BEYERDYNAMIC DT 770 PRO",
  "AMARAN 100X S & GODOX",
  "ZOOM PODTRAK P4 & H6",
];

export default function CurvedMarqueeDivider() {
  return (
    <div className="relative -mt-1 overflow-hidden bg-[#e8be99] pt-2">
      {/* Curved Espresso Arch */}
      <div className="relative rounded-t-[2.75rem] bg-[#231812] py-4 sm:rounded-t-[4rem] sm:py-5">
        <div className="overflow-hidden">
          <div className="juno-marquee-track flex items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
                <span className="font-display text-xs font-black uppercase tracking-[0.18em] text-[#faf4ed] sm:text-sm">
                  {item}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#e8be99]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Smooth cream transition base */}
      <div className="h-5 bg-[#231812]">
        <div className="h-full w-full rounded-t-[2.25rem] bg-[#faf4ed] sm:rounded-t-[3.5rem]" />
      </div>
    </div>
  );
}
