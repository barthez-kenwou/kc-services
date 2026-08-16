import { MANIFESTO_TICKER } from "./manifesto-data";

export const ManifestoTicker = () => (
  <div className="relative mt-24 overflow-hidden border-y border-white/10 py-6">
    <div className="marquee-track flex gap-16 whitespace-nowrap">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center gap-16">
          {MANIFESTO_TICKER.map((t) => (
            <span
              key={`${t}-${k}`}
              className="flex items-center gap-16 font-display text-2xl italic text-white/30"
            >
              {t}
              <span className="size-1.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
