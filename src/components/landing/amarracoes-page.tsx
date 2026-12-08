import Image from "next/image";
import { plans, productName } from "@/config/checkout";
import { questions, rituals, type RitualKey } from "@/data/amarracoes";
import { trustSection } from "@/data/landing-content";
import { ProofGallery } from "@/components/ui/proof-gallery";
import { HeroScene } from "./hero-scene";
import { RitualPreview } from "./ritual-preview";
import { BuyLink } from "./buy-link";
import { StickyCta } from "./sticky-cta";
import styles from "./amarracoes.module.css";

const instagram = "https://www.instagram.com/magia.astarte/";

const reviews = [
  "/provas/prova4.png",
  "/provas/prova19.png",
  "/provas/prova15.png",
  "/provas/prova9.png",
  "/provas/prova10.png",
].flatMap((src) => trustSection.prints.filter((print) => print.src === src));

function Brand() {
  return <a href="#inicio" aria-label="Magia Astarte, início" className={styles.brand}>Magia Astarte</a>;
}

function Price() {
  return <div className={styles.price}><strong>{plans.practice.priceDisplay}</strong><span>Pagamento único</span></div>;
}

export function AmarracoesPage({ initial, fromAd, checkout }: { initial: RitualKey; fromAd: boolean; checkout: string }) {
  const ritual = rituals[initial];
  const [headline, emphasis] = ritual.headline;

  return (
    <div className={styles.page} id="inicio">
      <a className={styles.skip} href="#principal">Ir para o conteúdo</a>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Brand />
          <nav aria-label="Navegação principal">
            <a href="#amarracoes">Ver por dentro</a>
            <a href="#relatos">Depoimentos</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
        </div>
      </header>

      <main id="principal">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroInner}>
            <div className={styles.heroIntro}>
              <p className={styles.productName}>{productName}</p>
              <h1 id="hero-title" data-long-title={initial !== "morangos" || undefined}>
                {headline} <em>{emphasis}</em>
              </h1>
              <p className={styles.heroDescription}>
                {fromAd ? ritual.bridge : "Na amarração dos 21 morangos, você escreve o que gostaria de viver de novo com seu amor. O e-book traz o preparo completo dessa e de outras 20 práticas."}
              </p>
            </div>

            <HeroScene key={fromAd ? initial : "principal"}
              still={fromAd ? ritual.image : "/amarracoes/rosa-em-veludo.webp"}
              alt={fromAd ? ritual.scene : ""} angle={fromAd ? initial : undefined} />

            <div className={styles.heroOffer} id="hero-cta">
              <Price />
              <BuyLink href={checkout} placement="hero" />
              <p className={styles.heroDelivery}>Acesso por e-mail após aprovação · Compra pela Kiwify</p>
              <a className={styles.heroSampleLink} href={fromAd ? "#conteudo" : "#amarracoes"}>
                Ler uma amostra <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <RitualPreview key={initial} initial={initial} fromAd={fromAd} />

        <section id="opcoes" className={styles.offer} aria-labelledby="offer-title">
          <div className={styles.offerInner}>
            <div className={styles.offerStory}>
              <h2 id="offer-title" className={styles.sectionTitle}>Leve as 21 amarrações completas</h2>
              <p>Já salvou simpatias e ficou na dúvida de qual fazer? Nesta edição da Magia Astarte, você compara sete opções pra sua situação. Em cada prática, os materiais, a ordem do preparo e como encerrar ficam na mesma página.</p>
              <section id="relatos" className={styles.reviewPanel} aria-labelledby="relatos-titulo">
                <h3 id="relatos-titulo">Quem já comprou na Magia Astarte</h3>
                <figure className={styles.readerQuote}>
                  <blockquote>“bem fácil de compreender e ajuda muito”</blockquote>
                  <figcaption>Sara Vales, sobre a leitura de um e-book da Magia Astarte</figcaption>
                </figure>
                <details className={styles.reviewDisclosure}>
                  <summary>Ver os comentários originais <span aria-hidden="true">↓</span></summary>
                  <ProofGallery items={reviews} className={styles.proofs} initialVisible={2} />
                </details>
              </section>
            </div>

            <div className={styles.offerCard}>
              <div className={styles.offerHeader}>
                <Image className={styles.offerCover} src="/amarracoes/capa.webp" alt="" width={540} height={810}
                  sizes="(min-width: 600px) 84px, 17vw" />
                <div>
                  <p className={styles.offerName}>{productName}</p>
                  <p className={styles.offerFormat}>E-book de 25 páginas, pra ler no celular</p>
                </div>
              </div>
              <Price />
              <BuyLink href={checkout} placement="offer" />
              <div className={styles.offerTerms}>
                <p><strong>Pagamento pela Kiwify.</strong> O acesso chega no seu e-mail após a aprovação.</p>
                <p>Você tem <strong>7 dias</strong> pra ler e pedir reembolso pela Kiwify.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.faq} id="duvidas" aria-labelledby="faq-title">
          <div className={styles.faqInner}>
            <h2 className={styles.sectionTitle} id="faq-title">Dúvidas antes de comprar</h2>
            <div>
              <div>
                {questions.map(([question, answer]) => (
                  <details className={styles.question} key={question}>
                    <summary>{question}<i className={styles.plus} aria-hidden="true" /></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
              <div className={styles.faqFinish}>
                <Price />
                <BuyLink href={checkout} placement="final" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}><Brand /><a href={instagram} aria-label="Falar com a Magia Astarte no Instagram">@magia.astarte</a></div>
      </footer>
      <StickyCta href={checkout} />
    </div>
  );
}
