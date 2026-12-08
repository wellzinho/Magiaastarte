import type { Metadata } from "next";
import { MetaViewContent } from "@/components/analytics/meta-view-content";
import { AmarracoesPage } from "@/components/landing/amarracoes-page";
import { getCheckoutHref, productName } from "@/config/checkout";
import { campaignRitual } from "@/data/amarracoes";

const title = productName + " | Magia Astarte";
const description = "Quer reatar, voltar a conversar ou reacender a relação? Escolha pelo momento de vocês e veja como começa uma das 21 amarrações de Pombagira.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Magia Astarte", title, description, url: "/", images: [{ url: "/amarracoes/capa.webp", alt: productName, width: 540, height: 810 }] },
  twitter: { card: "summary", title, description, images: ["/amarracoes/capa.webp"] },
};

type Search = Record<string, string | string[] | undefined>;

export default async function Home({ searchParams }: { searchParams: Promise<Search> }) {
  const query = await searchParams;
  const selected = campaignRitual(query.criativo) ?? campaignRitual(query.utm_content);
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first) params.set(key, first);
  }
  if (selected && !params.get("utm_content")) params.set("utm_content", selected);
  return <>
    <MetaViewContent />
    <AmarracoesPage initial={selected ?? "morangos"} fromAd={Boolean(selected)} checkout={getCheckoutHref("practice", params)} />
  </>;
}
