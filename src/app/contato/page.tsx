import type { Metadata } from "next";
import { MapPin, Clock, Mail, Instagram, Car, CalendarCheck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { contato, horarios } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a IB Clinic em Jundiaí pelo WhatsApp, Instagram ou e-mail. Endereço, horários e como chegar.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fale com a gente"
        titulo="Contato e localização"
        descricao="Atendemos somente com agendamento. Será um prazer receber você."
      />

      <section className="section bg-cream">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-brown">Canais de atendimento</h2>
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
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <a href={`mailto:${contato.email}`} className="transition-colors hover:text-brown">
                  {contato.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <a
                  href={contato.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brown"
                >
                  @{contato.instagramUsuario}
                </a>
              </li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={linkWhatsApp()} external>
                Agendar no WhatsApp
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
              className="h-full min-h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
