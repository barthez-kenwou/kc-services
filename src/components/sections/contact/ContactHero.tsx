import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SITE, whatsappLink } from "@/data/site";
import { externalLinkProps } from "@/lib/security";

export const ContactHero = () => (
  <section className="relative overflow-hidden bg-background pb-20 pt-36 md:pb-24 md:pt-48">
    <div
      className="absolute -right-32 -top-20 -z-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl"
      aria-hidden
    />
    <div
      className="absolute -left-32 bottom-0 -z-10 h-[320px] w-[320px] rounded-full bg-accent/10 blur-3xl"
      aria-hidden
    />
    <div className="container-wide">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow">Contact — Démarrons</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display-1 mt-8 text-balance">
              Une idée. Un objectif.
              <span className="block italic text-primary">Une réponse sous 24 h.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lead mt-8 max-w-2xl">
              Décrivez-nous votre projet — devis détaillé, planning et budget transparent. Sans
              engagement.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.25} className="lg:col-span-4">
          <div className="grid gap-3">
            <motion.a
              href={whatsappLink()}
              {...externalLinkProps}
              whileHover={{ x: 4 }}
              className="group flex items-center justify-between gap-4 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-primary"
            >
              <span className="flex items-center gap-4">
                <span className="relative flex size-10 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30" />
                  <MessageCircle className="relative size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    WhatsApp
                  </span>
                  <span className="block text-sm font-medium text-foreground">
                    Réponse immédiate
                  </span>
                </span>
              </span>
              <Send className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href={`mailto:${SITE.email}`}
              whileHover={{ x: 4 }}
              className="group flex items-center justify-between gap-4 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-primary"
            >
              <span className="flex items-center gap-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Email
                  </span>
                  <span className="block text-sm font-medium text-foreground">{SITE.email}</span>
                </span>
              </span>
              <Send className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
