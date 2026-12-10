"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { chapters, ritualPreviews, type RitualKey } from "@/data/amarracoes";
import { BuyLink } from "./buy-link";
import styles from "./amarracoes.module.css";

export function RitualPreview({ initial, checkout }: { initial: RitualKey; checkout: string }) {
  const [selected, setSelected] = useState(initial);
  const reader = useRef<HTMLDialogElement>(null);
  const chapter = chapters.find(({ samples }) => samples.some((sample) => sample === selected))!;
  const featured = ritualPreviews[selected];
  const sample = featured.reader;
  const fullPage = sample.fullPage;

  const instructions = (
    <div className={styles.previewExcerpt}>
      <h4>O que separar</h4>
      <p>{sample.materials}</p>
      <h4>{fullPage ? "Como fazer" : "Como começa"}</h4>
      <ol>{sample.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      {fullPage && <>
        <h4>Quando fazer</h4><p>{fullPage.timing}</p>
        <h4>Como encerrar</h4><p>{fullPage.closing}</p>
      </>}
    </div>
  );

  function selectSample(key: RitualKey) {
    setSelected(key);
    reader.current?.scrollTo({ top: 0 });
  }

  return (
    <section id="amarracoes" className={styles.preview} aria-labelledby="catalog-title">
      <div className={styles.previewInner}>
        <header className={styles.sectionIntro}>
          <h2 id="catalog-title" className={styles.sectionTitle}>Como está a história de vocês hoje?</h2>
          <p>Escolha um capítulo para ver uma prática por dentro.</p>
        </header>
        <div className={styles.chapterPicker} role="group" aria-label="Escolha seu capítulo">
          {chapters.map((item) => (
            <button key={item.name} type="button" aria-pressed={item === chapter}
              aria-controls="conteudo" onClick={() => selectSample(item.samples[0])}>
              <Image src={item.image} width={128} height={76} sizes="(min-width: 830px) 80px, 32vw" alt="" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        {chapter.samples.length > 1 && (
          <div className={styles.sampleOptions} role="group" aria-label="Práticas deste capítulo">
            {chapter.samples.map((key) => (
              <button type="button" key={key} aria-pressed={selected === key}
                aria-controls="conteudo" onClick={() => selectSample(key)}>{ritualPreviews[key].tab}</button>
            ))}
          </div>
        )}

        <article id="conteudo" className={styles.previewSpread} aria-labelledby="preview-title">
          <div className={styles.previewLead}>
            <p className={styles.folio}>
              {fullPage ? "Prática completa do e-book" : "Trecho do e-book"}<span>Pág. {sample.page}</span>
            </p>
            <h3 id="preview-title" className={styles.previewTitle} aria-live="polite">{featured.title}</h3>
            <p className={styles.previewDescription}>{featured.description}</p>
            {instructions}
          </div>
          <button className={styles.sampleFrame} type="button" aria-haspopup="dialog" onClick={() => reader.current?.showModal()}>
            <Image key={selected} src={sample.image} width={sample.width} height={sample.height}
              alt="" sizes="(min-width: 1200px) 520px, (min-width: 830px) 46vw, 84vw" />
            <span className={styles.sampleCaption}>{fullPage ? "Abrir a página inteira" : "Ampliar trecho"} <span aria-hidden="true">↗</span></span>
          </button>
        </article>

        <div className={styles.chapterMore}>
          <div>
            <h3>Neste capítulo também</h3>
            <ul>{chapter.examples.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
          <BuyLink href={checkout} placement="sample" />
        </div>

        <dialog ref={reader} className={styles.dialog} aria-labelledby="sample-title"
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
          <div className={styles.dialogSheet}>
            <div className={styles.dialogTop}>
              <p id="sample-title">{featured.title} · pág. {sample.page}</p>
              <button type="button" onClick={() => reader.current?.close()} autoFocus>Fechar</button>
            </div>
            <Image className={styles.readerPage} src={fullPage?.image ?? sample.image} width={sample.width}
              height={fullPage?.height ?? sample.height} alt={`Página ${sample.page} de ${featured.title}. O texto também está disponível na página de venda.`}
              sizes="(min-width: 760px) 520px, 88vw" />
            <details key={selected} className={styles.originalPage}>
              <summary>Ler em letras maiores</summary>
              {instructions}
            </details>
            <div className={styles.sampleOptions} role="group" aria-label="Outras páginas do livro">
              {chapters.flatMap(({ samples }) => samples.map((key) => (
                <button type="button" key={key} aria-pressed={key === selected}
                  onClick={() => selectSample(key)}>{ritualPreviews[key].tab}</button>
              )))}
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
