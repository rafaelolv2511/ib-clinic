import Image from "next/image";
import Button from "@/components/ui/Button";
import { sobre, site } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden">
      <Image
        src={sobre.heroImagem}
        alt={sobre.heroImagemAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Camada de leitura sobre a imagem */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brown/45 via-brown/25 to-brown/55"
      />

      <div className="relative z-10 flex min-h-[88vh] flex-col items-center justify-center px-5 text-center">
        <p className="mb-5 animate-fade-up text-[11px] font-medium uppercase tracking-widest2 text-cream/90">
          {site.slogan}
        </p>
        <h1 className="max-w-3xl animate-fade-up font-serif text-[2.9rem] leading-[1.06] text-cream drop-shadow-sm md:text-7xl">
          {sobre.heroTitulo}
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-[15px] leading-relaxed text-cream/85">
          {sobre.heroSubtitulo}
        </p>
        <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3">
          <Button href={linkWhatsApp()} external>
            Agendar no WhatsApp
          </Button>
          <Button href="/servicos" variant="claro">
            Conhecer serviços
          </Button>
        </div>
      </div>
    </section>
  );
}
