import Button from "@/components/ui/Button";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function CtaFinal() {
  return (
    <section className="bg-brown">
      <div className="container-site flex flex-col items-center py-20 text-center md:py-28">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-light">
          Sua jornada começa aqui
        </p>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight text-cream md:text-5xl">
          Pronta para cuidar de você?
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cream/75">
          Agende sua avaliação e descubra um plano de tratamento pensado
          especialmente para você.
        </p>
        <div className="mt-9">
          <Button href={linkWhatsApp()} external>
            Agendar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
