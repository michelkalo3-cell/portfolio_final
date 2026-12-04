import * as React from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const lastSentAt = React.useRef(0);
  const [feedback, setFeedback] = React.useState("");
  const [sending, setSending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const subject = String(values.get("subject") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    if (![name, email, subject, message].every(Boolean)) {
      setFeedback("Veuillez remplir tous les champs.");
      return;
    }
    if (!EMAIL.test(email)) {
      setFeedback("Adresse email invalide.");
      return;
    }
    if (Date.now() - lastSentAt.current < 30_000) {
      setFeedback("Veuillez attendre 30 secondes avant de renvoyer un message.");
      return;
    }
    setSending(true);
    setFeedback("");
    try {
      await emailjs.sendForm("service_5ha6x3n", "template_z0ip32b", form);
      lastSentAt.current = Date.now();
      setFeedback("Message envoyé. Merci pour votre prise de contact !");
      form.reset();
    } catch {
      setFeedback("L’envoi a échoué. Réessayez ou contactez-moi directement par email.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="relative z-10 bg-[#0D0D0D] py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF8C00]">Parlons de votre projet</span>
          <h2 className="font-syne text-3xl font-extrabold text-white md:text-4xl">Me <span className="text-gradient-orange">contacter</span></h2>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-400">Décrivez votre besoin : site web, application mobile ou intégration IA. Je vous répondrai rapidement.</p>
          <div className="mt-8 space-y-4 text-sm text-neutral-300">
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#FF8C00]" /> Daloa, Côte d’Ivoire · Remote</p>
            <a className="flex items-center gap-3 hover:text-[#FF8C00]" href="mailto:contact@charamou.dev"><Mail className="h-4 w-4 text-[#FF8C00]" /> contact@charamou.dev</a>
            <a className="flex items-center gap-3 hover:text-[#FF8C00]" href="tel:+2250508254899"><Phone className="h-4 w-4 text-[#FF8C00]" /> +225 05 08 25 48 99</a>
            <a className="flex items-center gap-3 hover:text-[#FF8C00]" href="https://wa.me/2250508254899" target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 text-[#FF8C00]" /> Écrire sur WhatsApp</a>
          </div>
        </div>
        <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-neutral-300">Votre nom<input name="name" autoComplete="name" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#FF8C00]" /></label>
            <label className="space-y-2 text-sm text-neutral-300">Votre email<input name="email" type="email" autoComplete="email" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#FF8C00]" /></label>
          </div>
          <label className="block space-y-2 text-sm text-neutral-300">Sujet<input name="subject" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#FF8C00]" /></label>
          <label className="block space-y-2 text-sm text-neutral-300">Votre message<textarea name="message" rows={5} className="w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#FF8C00]" /></label>
          {feedback && <p role="status" aria-live="polite" className="text-sm text-[#FFB347]">{feedback}</p>}
          <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-[#FF8C00] px-6 py-3 font-semibold text-[#0D0D0D] transition hover:bg-[#FFB347] disabled:opacity-60"><Send className="h-4 w-4" />{sending ? "Envoi…" : "Envoyer le message"}</button>
        </form>
      </div>
    </section>
  );
}
