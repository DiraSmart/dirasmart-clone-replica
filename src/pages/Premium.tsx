import { useState } from "react";
import { ArrowRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { PREMIUM_FAQ } from "@/data/premiumFaq";
import PremiumResidential from "./PremiumResidential";

const WEB3FORMS_KEY = "1cd751d7-540f-4cad-8f38-00d2784ff893";
const WHATSAPP_NUMBER = "50765956439";

type Lang = "es" | "en";

const Premium = () => {
  const { language, localePath } = useLanguage();
  const lang = language as Lang;
  const es = lang === "es";

  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormState("submitting");
    setErrorMsg("");
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_KEY);
    const name = (formData.get("name") as string) || "Premium";
    formData.append("subject", `[DiraSmart Premium] ${name}`);
    formData.append("from_name", "DiraSmart - Lead premium residencial");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        setFormState("success");
        form.reset();
      } else {
        setFormState("error");
        setErrorMsg(json.message || (es ? "Error inesperado." : "Unexpected error."));
      }
    } catch (err) {
      setFormState("error");
      setErrorMsg(err instanceof Error ? err.message : String(err));
    }
  };

  const whatsappMessage = es
    ? "Hola, me interesa el catálogo Premium de DiraSmart para mi casa."
    : "Hello, I'm interested in the DiraSmart Premium catalog for my home.";

  return (
    <div className="min-h-screen bg-background relative">
      <Header />
      <span
        aria-hidden="true"
        className="absolute top-16 sm:top-20 md:top-24 right-4 sm:right-6 z-40 text-foreground/30 text-xs tracking-wide font-light select-none"
      >
        בּ״ה
      </span>

      <main id="main-content">

        {/* ───────────────── HERO ───────────────── */}
        <PremiumResidential es={es} commercialPath={localePath("/comercial")} />

        <section id="faq" className="premium-faq" aria-labelledby="premium-faq-title">
          <div className="premium-shell premium-faq-inner">
            <header className="premium-faq-lead">
              <h2 id="premium-faq-title">{es ? "Antes de decidir la instalación" : "Before planning your installation"}</h2>
              <p>{es ? "Lo que conviene revisar en tus planos y en la casa antes de elegir los equipos." : "What to check in the plans and in your home before choosing the equipment."}</p>
              <a href="#hablemos">{es ? "Revisemos tu proyecto" : "Let's review your project"} <ArrowRight size={16} aria-hidden /></a>
            </header>
            <div className="premium-faq-list">
              {PREMIUM_FAQ.map(({ question, answer }) => (
                <article key={question.es}>
                  <h3>{question[lang]}</h3>
                  <p>{answer[lang]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="hablemos" className="premium-contact" aria-labelledby="premium-contact-title">
          <div className="premium-shell premium-contact-inner">
            <div className="premium-contact-image">
              <img src="/premium/residencial/villa-steurer.webp" alt="" loading="lazy" />
              <div className="premium-contact-copy">
                <h2 id="premium-contact-title">{es ? "Empecemos por tus planos" : "Let’s start with your plans"}</h2>
                <p>{es ? "Cuéntanos dónde queda tu casa y en qué etapa está. Con eso podemos empezar a definir qué vale la pena integrar." : "Tell us where your home is and what stage it’s in. We can use that to start defining what’s worth integrating."}</p>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer">
                  {es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"} <ArrowRight size={16} aria-hidden />
                </a>
              </div>
            </div>
            <div className="premium-contact-form">
              <h3>{es ? "Cuéntanos sobre la obra" : "Tell us about the build"}</h3>
              {formState === "success" ? (
                <div className="flex flex-col items-center text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-primary mb-3" strokeWidth={1.5} />
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    {es ? "Recibido. Gracias." : "Received. Thank you."}
                  </h4>
                  <p className="text-muted-foreground max-w-sm">
                    {es
                      ? "Te contactaremos para coordinar."
                      : "We'll be in touch to coordinate."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field name="name" label={es ? "Nombre" : "Name"} required />
                    <Field name="phone" label={es ? "Teléfono / WhatsApp" : "Phone / WhatsApp"} type="tel" required />
                  </div>
                  <Field name="email" label={es ? "Correo" : "Email"} type="email" required />
                  <Field
                    name="project"
                    label={es ? "Ubicación del proyecto" : "Project location"}
                    placeholder={es ? "Costa del Este, Coronado, Punta Pacífica…" : "Costa del Este, Coronado, Punta Pacífica…"}
                    required
                  />
                  <div>
                    <label htmlFor="premium-message" className="block text-sm font-medium text-foreground mb-1.5">
                      {es ? "Cuéntanos brevemente" : "Brief description"}
                    </label>
                    <textarea
                      id="premium-message"
                      name="message"
                      rows={4}
                      placeholder={
                        es
                          ? "Tamaño aproximado, fase de obra, qué te interesa integrar…"
                          : "Approximate size, construction phase, what you'd like to integrate…"
                      }
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition resize-none"
                    />
                  </div>

                  {formState === "error" && (
                    <div className="flex items-start gap-2 text-destructive text-sm">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out-strong motion-safe:active:scale-[0.97]"
                  >
                    {formState === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {es ? "Enviando…" : "Sending…"}
                      </>
                    ) : (
                      <>
                        {es ? "Enviar consulta" : "Send"}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

const Field = ({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) => (
  <div>
    <label htmlFor={`premium-${name}`} className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
    <input
      id={`premium-${name}`}
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition"
    />
  </div>
);

export default Premium;
