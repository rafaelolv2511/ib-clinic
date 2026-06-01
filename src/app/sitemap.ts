import type { MetadataRoute } from "next";
import { site, servicos } from "@/data/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const rotasFixas = [
    "",
    "/servicos",
    "/servicos/lista",
    "/sobre",
    "/espaco",
    "/contato",
    "/politica-de-privacidade",
  ];

  const paginasFixas = rotasFixas.map((rota) => ({
    url: `${base}${rota}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: rota === "" ? 1 : 0.8,
  }));

  const paginasServicos = servicos.map((s) => ({
    url: `${base}/servicos/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...paginasFixas, ...paginasServicos];
}
