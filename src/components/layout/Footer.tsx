import Link from "next/link";
import Image from "next/image";
import { Instagram, MapPin, Clock, Mail } from "lucide-react";
import { site, contato, horarios, footerLinks } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer id="contato" className="scroll-mt-24 bg-brown text-cream/80">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <Image
            src={site.logo}
            alt={site.nome}
            width={120}
            height={111}
            className="h-14 w-auto"
          />
          <p className="mt-4 text-[13px] leading-relaxed text-cream/70">
            {site.slogan} — estética, saúde e autoestima em {site.cidade}.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-light">
            Navegação
          </h2>
          <ul className="space-y-2.5 text-[13px]">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-light">
            Contato
          </h2>
          <ul className="space-y-3 text-[13px]">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{contato.endereco.completo}</span>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{horarios.resumo}</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${contato.email}`} className="transition-colors hover:text-cream">
                {contato.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-light">
            Agende
          </h2>
          <div className="flex flex-col gap-3">
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit rounded-md bg-gold px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-brown transition-colors hover:bg-gold-light"
            >
              WhatsApp
            </a>
            <a
              href={contato.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-cream"
            >
              <Instagram className="h-4 w-4 text-gold" aria-hidden="true" />
              @{contato.instagramUsuario}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-content flex-col gap-1.5 px-5 py-6 text-[11.5px] text-cream/55 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {ano} {site.nome}. Todos os direitos reservados.
          </p>
          <p>
            {site.profissional.nomeExibicao} · {site.profissional.profissao} ·{" "}
            {site.profissional.registro}
          </p>
        </div>
      </div>
    </footer>
  );
}
