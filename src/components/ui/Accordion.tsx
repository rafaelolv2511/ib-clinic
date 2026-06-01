"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/site-content";

export default function Accordion({ itens }: { itens: FaqItem[] }) {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="divide-y divide-gold/15 border-y border-gold/15">
      {itens.map((item, i) => {
        const ativo = aberto === i;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                onClick={() => setAberto(ativo ? null : i)}
                aria-expanded={ativo}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
              >
                <span className="font-serif text-xl text-brown">
                  {item.pergunta}
                </span>
                <Plus
                  className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-300 ${
                    ativo ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              className={`grid transition-all duration-300 ease-out ${
                ativo ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl text-[14.5px] leading-relaxed text-brown-soft">
                  {item.resposta}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
