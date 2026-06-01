import { MapPin, Clock, Car, CalendarCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { contato, horarios } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Localizacao() {
  return (
    <section className="section bg-cream">
      <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading
            eyebrow="Onde estamos"
            titulo="Visite a IB Clinic em Jundiaí"
          />
          <ul className="mt-8 space-y-5 text-[14.5px] text-brown-soft">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>{contato.endereco.completo}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>{horarios.resumo}</span>
            </li>
            <li className="flex gap-3">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>{horarios.observacao}</span>
            </li>
            <li className="flex gap-3">
              <Car className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>Estacionamento disponível.</span>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={linkWhatsApp()} external>
              Falar no WhatsApp
            </Button>
            <Button href={contato.mapsRota} variant="secundario" external>
              Como chegar
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-gold/15">
          <iframe
            src={contato.mapsEmbed}
            title="Mapa da localização da IB Clinic"
            className="h-full min-h-[340px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
