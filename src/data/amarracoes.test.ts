import { describe, expect, it } from "vitest";
import { getCheckoutHref } from "@/config/checkout";
import { campaignRitual, chapters, rituals, ritualPreviews } from "./amarracoes";

describe("entrada dos anúncios da Magia Astarte", () => {
  it.each([
    ["maçã", "maca"],
    ["FEITICO_DA_MACA", "maca"],
    ["21-Amarracoes-Dois-Retratos-Reels", "maca"],
    ["quero-reatar", "reatar"],
    ["reatar_maca", "maca"],
    ["reatar-homem-do-show", "homem"],
    ["quer_ela_de_volta", "homem"],
    ["21-Morangos-Eu-Mesmo-Posso-Fazer", "morangos"],
    ["21-Amarracoes-Homem-Tambem-Pode1", "homem"],
    ["21-Amarrações-Sete-Nós-Fazer-Sozinha", "sete-nos"],
  ])("associa %s à amarração correspondente", (content, expected) => {
    expect(campaignRitual(content)).toBe(expected);
  });

  it("usa a edição padrão para campanhas desconhecidas", () => {
    expect(campaignRitual("nova-campanha")).toBeUndefined();
  });

  it("liga cada entrada a uma amostra que existe no capítulo", () => {
    for (const entry of Object.values(rituals)) {
      expect(chapters.some(({ samples }) => samples.some((key) => key === entry.sample))).toBe(true);
      expect(ritualPreviews[entry.sample].reader.page).toBeGreaterThan(0);
    }
    expect(ritualPreviews[rituals.maca.sample].reader.fullPage).toBeDefined();
  });

  it("mantém o checkout e as UTMs após a escolha da entrada", () => {
    const attribution = "utm_source=meta&utm_medium=cpc&utm_campaign=retorno&utm_content=sete-nos&utm_term=video&utm_id=123&fbclid=sample-click";
    expect(getCheckoutHref("practice", "criativo=sete-nos&" + attribution))
      .toBe("https://pay.kiwify.com.br/L3igk0G?" + attribution);
    expect(getCheckoutHref("practice")).toBe("https://pay.kiwify.com.br/L3igk0G");
  });
});
