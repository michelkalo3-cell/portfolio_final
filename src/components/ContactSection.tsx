import * as React from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactLinks = [
  { label: "Email", value: "contact@charamou.dev", href: "mailto:contact@charamou.dev", Icon: Mail, color: "from-orange-500 to-amber-500" },
  { label: "Téléphone", value: "+225 05 08 25 48 99", href: "tel:+2250508254899", Icon: Phone, color: "from-emerald-500 to-green-600" },
  { label: "WhatsApp", value: "+225 05 08 25 48 99", href: "https://wa.me/2250508254899", Icon: MessageCircle, color: "from-green-500 to-emerald-700" },
  { label: "Localisation", value: "Daloa — Côte d’Ivoire 🇨🇮", href: undefined, Icon: MapPin, color: "from-amber-500 to-orange-500" },
  { label: "LinkedIn", value: "linkedin.com/in/michel-kalo", href: "https://www.linkedin.com/in/michel-kalo", Icon: Linkedin, color: "from-sky-600 to-blue-700" },
  { label: "GitHub", value: "michelkalo3-cell", href: "https://github.com/michelkalo3-cell", Icon: Github, color: "from-neutral-700 to-neutral-500" },
];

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
    <section id="contact" className="relative z-10 bg-gradient-to-b from-[#F5F0E6] to-[#FBF7F0] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A86E00]">Parlons-en</span>
          <h2 className="font-syne text-3xl font-extrabold text-[#0B2141] md:text-4xl"><span className="text-gradient-orange">Contactez</span>-moi</h2>
          <p className="mt-3 text-[#5A687C]">Un projet web, mobile ou IA ? Discutons-en.</p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col gap-3">
            {contactLinks.map(({ label, value, href, Icon, color }) => {
              const contents = <><span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-[#0B2141] shadow-lg`}><Icon className="h-5 w-5" /></span><span className="min-w-0"><span className="mb-0.5 block text-[11px] font-semibold uppercase tracking-wider text-[#6B7889]">{label}</span><span className="block truncate text-sm text-[#33455E]">{value}</span></span></>;
              return href ? <a key={label} className="flex items-center gap-4 rounded-2xl border border-[#041E42]/10 bg-[#FFFFFF] p-4 backdrop-blur transition hover:translate-x-1 hover:border-orange-500/30 hover:shadow-lg hover:shadow-black/20" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{contents}</a> : <div key={label} className="flex items-center gap-4 rounded-2xl border border-[#041E42]/10 bg-[#FFFFFF] p-4">{contents}</div>;
            })}
          </div>

          <div className="rounded-3xl border border-[#041E42]/10 bg-[#FFFFFF] p-6 shadow-xl shadow-black/20 sm:p-9">
            <div className="mb-7"><h3 className="font-syne text-xl font-bold text-[#0B2141]">Envoyer un message</h3><p className="mt-1 text-sm text-[#6B7889]">Je réponds sous 24h</p></div>
            <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-[#46566D]">Votre nom<input name="name" autoComplete="name" placeholder="Ex. : Kouassi Amani" className="w-full rounded-xl border border-[#041E42]/10 bg-[#041E42]/[0.03] px-4 py-3 text-[#0B2141] outline-none transition focus:border-orange-500/50 focus:bg-orange-500/[0.04] focus:ring-2 focus:ring-orange-500/10" /></label>
                <label className="space-y-2 text-sm text-[#46566D]">Votre email<input name="email" type="email" autoComplete="email" placeholder="nom@exemple.com" className="w-full rounded-xl border border-[#041E42]/10 bg-[#041E42]/[0.03] px-4 py-3 text-[#0B2141] outline-none transition focus:border-orange-500/50 focus:bg-orange-500/[0.04] focus:ring-2 focus:ring-orange-500/10" /></label>
              </div>
              <label className="block space-y-2 text-sm text-[#46566D]">Sujet<input name="subject" placeholder="Ex. : Développement d’une app Android" className="w-full rounded-xl border border-[#041E42]/10 bg-[#041E42]/[0.03] px-4 py-3 text-[#0B2141] outline-none transition focus:border-orange-500/50 focus:bg-orange-500/[0.04] focus:ring-2 focus:ring-orange-500/10" /></label>
              <label className="block space-y-2 text-sm text-[#46566D]">Votre message<textarea name="message" rows={5} placeholder="Décrivez votre projet…" className="w-full resize-y rounded-xl border border-[#041E42]/10 bg-[#041E42]/[0.03] px-4 py-3 text-[#0B2141] outline-none transition focus:border-orange-500/50 focus:bg-orange-500/[0.04] focus:ring-2 focus:ring-orange-500/10" /></label>
              {feedback && <p role="status" aria-live="polite" className="text-sm text-[#A86E00]">{feedback}</p>}
              <button type="submit" disabled={sending} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#F1B434] px-6 py-3.5 font-semibold text-[#04101F] shadow-lg shadow-orange-500/15 transition hover:-translate-y-0.5 hover:shadow-orange-500/25 disabled:opacity-60"><Send className="h-4 w-4" />{sending ? "Envoi…" : "Envoyer le message"}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
