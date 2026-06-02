"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site-content";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setAberto(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 bg-brown transition-colors duration-300 md:bg-cream ${
        rolou
          ? "md:bg-cream/95 md:shadow-[0_1px_0_rgba(214,172,100,0.25)] md:backdrop-blur"
          : "md:bg-cream"
      }`}
    >
      <div className="relative mx-auto flex max-w-content items-center justify-center px-5 py-3.5 md:justify-between md:px-8">
        <Link href="/" aria-label={`${site.nome} — página inicial`} className="flex items-center">
          <Image
            src={site.logo}
            alt={site.nome}
            width={132}
            height={122}
            priority
            className="h-12 w-auto md:h-14"
          />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const ativo =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[12px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  ativo ? "text-gold-dark" : "text-brown-soft hover:text-brown"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-md bg-gold px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-brown transition-colors hover:bg-gold-dark md:inline-flex"
        >
          Agendar
        </a>

        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-cream md:hidden"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {aberto && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-cream/15 bg-brown px-5 pb-6 pt-2 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setAberto(false)}
              className="block border-b border-cream/10 py-3.5 text-[13px] font-medium uppercase tracking-[0.16em] text-cream/80"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex justify-center rounded-md bg-gold px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-brown"
          >
            Agendar pelo WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
