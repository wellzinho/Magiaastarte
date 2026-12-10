"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import styles from "./amarracoes.module.css";

type Placement = "hero" | "sample" | "offer" | "final" | "sticky";

export function BuyLink({ href, placement }: { href: string; placement: Placement }) {
  return (
    <a href={href}
      id={placement === "offer" || placement === "final" ? placement + "-cta" : undefined}
      className={placement === "hero" ? styles.buy + " hero-mobile-cta" : styles.buy}
      onClick={() => sendGTMEvent({ event: "astarte_checkout_click", cta_position: placement }, "dataLayer")}>
      Quero as 21 amarrações
    </a>
  );
}
