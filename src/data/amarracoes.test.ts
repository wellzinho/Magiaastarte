import { describe, expect, it } from "vitest";
import { getCheckoutHref } from "@/config/checkout";
import { campaignRitual } from "./amarracoes";

describe("entrada dos anúncios da Magia Astarte", () => {
  it.each([
    ["21-Morangos-Eu-Mesmo-Posso-Fazer", "morangos"],
    ["21-Amarracoes-Homem-Tambem-Pode1", "homem"],
    ["21-Amarrações-Sete-Nós-Fazer-Sozinha", "sete-nos"],
  ])("associa %s à amarração correspondente", (content, expected) => {
    expect(campaignRitual(content)).toBe(expected);
  });

  it("usa a edição padrão para campanhas desconhecidas", () => {
    expect(campaignRitual("nova-campanha")).toBeUndefined();
  });

  it("mantém o checkout e as UTMs após a escolha da entrada", () => {
    const attribution = "utm_source=meta&utm_medium=cpc&utm_campaign=retorno&utm_content=sete-nos&utm_term=video";
    expect(getCheckoutHref("practice", "criativo=sete-nos&" + attribution))
      .toBe("https://pay.kiwify.com.br/L3igk0G?" + attribution);
    expect(getCheckoutHref("practice")).toBe("https://pay.kiwify.com.br/L3igk0G");
  });
});
