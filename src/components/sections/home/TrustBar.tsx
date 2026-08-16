import { TRUST_LOGOS } from "@/data/home";

export const TrustBar = () => (
  <section className="border-y border-border bg-surface py-8" aria-label="Ils nous font confiance">
    <div className="container-wide flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Ils nous font confiance
      </p>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-3 text-sm font-medium text-foreground/80">
        {TRUST_LOGOS.map((n) => (
          <span key={n} className="font-display tracking-tight">
            {n}
          </span>
        ))}
      </div>
    </div>
  </section>
);
