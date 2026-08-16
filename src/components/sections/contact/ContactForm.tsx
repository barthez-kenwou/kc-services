import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { SERVICE_FORM_OPTIONS } from "@/data/services";
import { sanitizePlainText } from "@/lib/security";

/**
 * Validation côté client minimale (KISS) — la validation forte vit côté serveur.
 * Anti-spam: honeypot caché + sanitisation basique du message.
 */
const validate = (data: FormData): string | null => {
  const email = String(data.get("email") ?? "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Email invalide.";
  const message = String(data.get("message") ?? "").trim();
  if (message.length < 10) return "Décrivez brièvement votre projet (10 caractères min).";
  if (data.get("website")) return "Spam détecté."; // honeypot
  return null;
};

export const ContactForm = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const err = validate(data);
    if (err) {
      toast.error(err);
      return;
    }
    setLoading(true);
    // Placeholder — branchez ici votre service email / Edge Function.
    const _payload = {
      name: sanitizePlainText(String(data.get("name") ?? ""), 120),
      phone: sanitizePlainText(String(data.get("phone") ?? ""), 32),
      email: sanitizePlainText(String(data.get("email") ?? ""), 200),
      service: sanitizePlainText(String(data.get("service") ?? ""), 80),
      message: sanitizePlainText(String(data.get("message") ?? ""), 4000),
    };
    setTimeout(() => {
      setLoading(false);
      toast.success("Message envoyé. Nous vous répondons sous 24 h.");
      form.reset();
    }, 800);
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6 rounded-sm border border-border bg-background p-8 md:p-10"
    >
      {/* Honeypot anti-bot — invisible aux humains, attire les bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom complet</Label>
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Votre nom"
            className="h-11 rounded-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            name="phone"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+237 ..."
            className="h-11 rounded-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="vous@entreprise.com"
          className="h-11 rounded-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Service souhaité</Label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="flex h-11 w-full rounded-sm border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="" disabled>
            Sélectionnez...
          </option>
          {SERVICE_FORM_OPTIONS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Votre projet</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={4000}
          placeholder="Décrivez votre projet, vos objectifs et votre échéance..."
          className="rounded-sm"
        />
      </div>

      <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
        {loading ? (
          "Envoi..."
        ) : (
          <>
            Envoyer le message <Send className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
};
