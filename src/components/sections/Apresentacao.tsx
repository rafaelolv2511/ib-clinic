import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { sobre } from "@/data/site-content";

export default function Apresentacao() {
  return (
    <section className="section bg-cream">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/ambiente/recepcao.jpg"
              alt="Dra. Isabela Testoni na recepção da IB Clinic"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <SectionHeading
            eyebrow="Quem somos"
            titulo="Uma abordagem integrada da beleza"
          />
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-brown-soft">
            <p>{sobre.quemSomos}</p>
            <p>{sobre.quemSomos2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
