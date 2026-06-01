import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, RefreshCw, Target, CheckCircle2, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import { servicos } from "@/data/site-content";
import { linkWhatsAppServico } from "@/lib/whatsapp";

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const servico = servicos.find((s) => s.slug === params.slug);
  if (!servico) return {};
  return {
    title: servico.nome,
    description: servico.resumoCurto,
    alternates: { canonical: `/servicos/${servico.slug}` },
    openGraph: {
      title: `${servico.nome} | IB Clinic`,
      description: servico.resumoCurto,
      images: [{ url: servico.imagemPrincipal }],
    },
  };
}

export default function ServicoPage({ params }: { params: { slug: string } }) {
  const servico = servicos.find((s) => s.slug === params.slug);
  if (!servico) notFound();

  const beneficios = servico.beneficios
    .split(",")
    .map((b) => b.trim())
    .filter(Boolean);

  const infos = [
    { icone: Target, rotulo: "Objetivo", valor: servico.objetivo },
    { icone: Clock, rotulo: "Duração média", valor: servico.duracao },
    { icone: RefreshCw, rotulo: "Sessões", valor: servico.sessoes },
    { icone: Users, rotulo: "Indicação", valor: servico.indicacao },
  ];

  return (
    <>
      <article className="bg-cream">
        <div className="container-site grid items-start gap-12 py-14 md:grid-cols-2 md:gap-16 md:py-20">
          <div className="md:sticky md:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
              <Image
                src={servico.imagemPrincipal}
                alt={servico.imagemAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <Link
              href="/servicos"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-gold-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Todos os serviços
            </Link>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-widest2 text-gold-dark">
              {servico.categoria}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight text-brown md:text-5xl">
              {servico.nome}
            </h1>
            <p className="mt-5 text-[15px] leading-relaxed text-brown-soft">
              {servico.descricaoCompleta}
            </p>

            {beneficios.length > 0 && (
              <div className="mt-8">
                <h2 className="font-serif text-2xl text-brown">Benefícios</h2>
                <ul className="mt-4 space-y-2.5">
                  {beneficios.map((b, i) => (
                    <li key={i} className="flex gap-2.5 text-[14.5px] text-brown-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {infos.map(({ icone: Icone, rotulo, valor }) => (
                <div
                  key={rotulo}
                  className="rounded-2xl border border-gold/15 bg-cream-card p-5"
                >
                  <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-dark">
                    <Icone className="h-4 w-4" aria-hidden="true" />
                    {rotulo}
                  </dt>
                  <dd className="mt-2 text-[13.5px] leading-relaxed text-brown-soft">
                    {valor}
                  </dd>
                </div>
              ))}
            </dl>

            {servico.observacoes && (
              <p className="mt-6 text-[13px] italic leading-relaxed text-brown-mute">
                {servico.observacoes}
              </p>
            )}

            <div className="mt-9">
              <Button href={linkWhatsAppServico(servico.nome)} external>
                Tenho interesse · WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </article>

      {servico.galeria && servico.galeria.length > 0 && (
        <section className="section bg-cream-deep/40">
          <div className="container-site">
            <h2 className="mb-3 text-center font-serif text-3xl text-brown">
              Resultados
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-center text-[14px] leading-relaxed text-brown-soft">
              Imagens reais publicadas com autorização. Os resultados podem variar
              conforme cada paciente.
            </p>
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {servico.galeria.map((img) => (
                <div
                  key={img.src}
                  className="overflow-hidden rounded-2xl border border-gold/15 bg-cream-card"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={900}
                    height={1600}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
