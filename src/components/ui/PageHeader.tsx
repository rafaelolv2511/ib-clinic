type Props = {
  eyebrow?: string;
  titulo: string;
  descricao?: string;
};

export default function PageHeader({ eyebrow, titulo, descricao }: Props) {
  return (
    <section className="bg-cream-deep/40">
      <div className="container-site py-16 text-center md:py-20">
        {eyebrow && (
          <p className="mb-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-dark">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-brown md:text-5xl">
          {titulo}
        </h1>
        {descricao && (
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-brown-soft">
            {descricao}
          </p>
        )}
      </div>
    </section>
  );
}
