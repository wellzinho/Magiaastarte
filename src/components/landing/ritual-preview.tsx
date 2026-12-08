"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { chapters, ritualPreviews, type RitualKey } from "@/data/amarracoes";
import styles from "./amarracoes.module.css";

export function RitualPreview({ initial, fromAd }: { initial: RitualKey; fromAd: boolean }) {
  const [chapterKey, setChapterKey] = useState(initial);
  const [selected, setSelected] = useState(initial);
  const reader = useRef<HTMLDialogElement>(null);
  const chapter = chapters.find((entry) => entry.preview === chapterKey)!;
  const featured = ritualPreviews[chapterKey];
  const selectedPreview = ritualPreviews[selected];
  const sample = selectedPreview.reader;

  function selectSample(key: RitualKey) {
    setSelected(key);
    reader.current?.scrollTo({ top: 0 });
  }

  function openReader() {
    selectSample(chapterKey);
    reader.current?.showModal();
  }

  return (
    <section id="amarracoes" className={styles.preview} aria-labelledby="catalog-title">
      <div className={styles.previewInner}>
        <header className={styles.sectionIntro}>
          <h2 id="catalog-title" className={styles.sectionTitle}>Qual amarração combina com a história de vocês?</h2>
          <p>Toque no que você está vivendo. Cada capítulo tem sete amarrações. Leia como começa uma delas.</p>
        </header>
        <div className={styles.chapterPicker} role="group" aria-label="Escolha seu capítulo">
          {chapters.map(({ preview, image, name }) => (
            <button key={preview} type="button" aria-pressed={preview === chapterKey}
              aria-controls="conteudo" onClick={() => setChapterKey(preview)}>
              <Image src={image} width={128} height={76} sizes="(min-width: 830px) 80px, 32vw" alt="" />
              <span>{name}</span>
            </button>
          ))}
        </div>

        <article id="conteudo" className={styles.previewSpread} aria-labelledby="preview-title">
          <div className={styles.previewLead}>
            <p className={styles.folio}>
              {fromAd && chapterKey === initial ? "A amarração do vídeo" : "Amostra do e-book"}
              <span>Pág. {featured.reader.page}</span>
            </p>
            <h3 id="preview-title" className={styles.previewTitle} aria-live="polite">{featured.title}</h3>
            <p className={styles.previewDescription}>{featured.description}</p>
            <div className={styles.previewExcerpt}>
              <h4>Como começa</h4>
              <ol>{featured.reader.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </div>
          </div>
          <button className={styles.sampleFrame} type="button" aria-haspopup="dialog" onClick={openReader}>
            <Image key={chapterKey} src={featured.reader.image} width={featured.reader.width}
              height={featured.reader.height} alt="" sizes="(min-width: 1200px) 520px, (min-width: 830px) 46vw, 84vw" />
            <span className={styles.sampleCaption}>Ampliar trecho da página {featured.reader.page} <span aria-hidden="true">↗</span></span>
          </button>
        </article>

        <div className={styles.chapterMore}>
          <div>
            <h3>Neste capítulo também</h3>
            <ul>{chapter.examples.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
          <a href="#opcoes">Ver a edição completa <span aria-hidden="true">↓</span></a>
        </div>

        <dialog ref={reader} className={styles.dialog} aria-labelledby="sample-title" aria-describedby="sample-note"
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
          <div className={styles.dialogSheet}>
            <div className={styles.dialogTop}>
              <p id="sample-title">
                Trecho da página {sample.page}<span className="sr-only"> · {selectedPreview.title}</span>
              </p>
              <button type="button" onClick={() => reader.current?.close()} autoFocus>Fechar</button>
            </div>
            <Image className={styles.readerPage} src={sample.image} width={sample.width} height={sample.height}
              alt={`Trecho original da página ${sample.page} de ${selectedPreview.title}. O texto está disponível logo abaixo.`}
              sizes="(min-width: 760px) 520px, 88vw" />
            <details key={selected} className={styles.originalPage}>
              <summary>Ler em letras maiores</summary>
              <div className={styles.sampleSteps}>
                <h2 className={styles.readerTitle}>{selectedPreview.title}</h2>
                <h3>Materiais</h3>
                <p>{sample.materials}</p>
                <h3>Como começa</h3>
                <ol>{sample.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
            </details>
            <div className={styles.sampleOptions} role="group" aria-label="Escolher outra prévia">
              {chapters.map(({ preview }) => (
                <button type="button" key={preview} aria-pressed={selected === preview} onClick={() => selectSample(preview)}>
                  {ritualPreviews[preview].tab}
                </button>
              ))}
            </div>
            <p id="sample-note" className={styles.readerNote}>O restante do preparo está no e-book completo.</p>
          </div>
        </dialog>
      </div>
    </section>
  );
}
