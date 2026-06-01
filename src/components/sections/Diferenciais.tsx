import { Sparkles, HeartHandshake, Leaf, ShieldCheck, UserCog, Gem } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { diferenciaisClinica } from "@/data/site-content";

const icones = [Gem, HeartHandshake, ShieldCheck, UserCog, Sparkles, Leaf];

export default function Diferenciais() {
  return (
    <section className="section bg-cream">
      <div className="container-site">
        <SectionHeading
          eyebrow="Por que a IB Clinic?"
          titulo="Uma experiência diferenciada"
          centro
        />
        <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {diferenciaisClinica.map((item, i) => {
            const Icone = icones[i % icones.length];
            return (
              <div key={i} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold-dark">
                  <Icone className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="pt-1 text-[14.5px] leading-relaxed text-brown-soft">
                  {item}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
