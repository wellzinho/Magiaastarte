"use client";

import { useEffect, useState } from "react";
import { plans } from "@/config/checkout";
import { BuyLink } from "./buy-link";
import styles from "./amarracoes.module.css";

export function StickyCta({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    if (!hero) return;
    const offers = [document.getElementById("offer-cta"), document.getElementById("final-cta")]
      .filter((offer) => offer !== null);

    const sync = () => {
      const hasVisibleOffer = offers.some((offer) => {
        const { top, bottom } = offer.getBoundingClientRect();
        return top <= window.innerHeight && bottom >= 0;
      });
      setVisible(hero.getBoundingClientRect().bottom < 0 && !hasVisibleOffer);
    };
    const observer = new IntersectionObserver(sync);
    observer.observe(hero);
    offers.forEach((offer) => observer.observe(offer));
    sync();
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <aside className={styles.sticky + " sticky-bar"} aria-label="Comprar o guia">
      <div><small>Guia digital</small><strong>{plans.practice.priceDisplay}</strong></div>
      <BuyLink href={href} placement="sticky" />
    </aside>
  );
}
