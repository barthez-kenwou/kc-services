import { Reveal } from "@/components/site/Reveal";
import { SITE } from "@/data/site";
import { CONTACT_CHANNELS } from "@/data/contact";
import { externalLinkProps, isExternal } from "@/lib/security";

export const ContactInfo = () => (
  <Reveal delay={0.1} className="lg:col-span-5">
    <div className="space-y-10">
      <div>
        <p className="eyebrow">Joignez-nous directement</p>
        <h2 className="display-3 mt-6">Une réponse immédiate vous attend.</h2>
      </div>

      <div className="space-y-px bg-border">
        {CONTACT_CHANNELS.map((c) => {
          const Icon = c.i;
          const external = isExternal(c.href);
          const Tag = c.href ? "a" : "div";
          return (
            <Tag
              key={c.t}
              {...(c.href ? { href: c.href } : {})}
              {...(external ? externalLinkProps : {})}
              className="flex items-start justify-between gap-4 bg-background p-6 transition-colors hover:bg-surface"
            >
              <div className="flex items-start gap-4">
                <Icon className="mt-1 size-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.t}</p>
                  <p className="mt-1 font-medium text-foreground">{c.v}</p>
                </div>
              </div>
              {c.note && (
                <span className="rounded-sm bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {c.note}
                </span>
              )}
            </Tag>
          );
        })}
      </div>

      <div className="rounded-sm border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Horaires</p>
        <p className="mt-3 text-sm text-foreground">{SITE.hours.week}</p>
        <p className="text-sm text-muted-foreground">{SITE.hours.saturday}</p>
      </div>
    </div>
  </Reveal>
);
