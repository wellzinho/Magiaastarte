export const rituals = {
  morangos: {
    headline: ["Quer seu amor", "de volta?"],
    scene: "Morangos e pétalas vermelhas na bandeja do anúncio, com um papel dobrado.",
    bridge: "Na amarração dos 21 morangos do vídeo, você escreve o que gostaria de viver de novo com seu amor. Veja como o preparo começa.",
    image: "/amarracoes/morangos.webp",
  },
  "sete-nos": {
    headline: ["Quer reacender", "a relação de vocês?"],
    scene: "Duas silhuetas de papel ligadas por uma fita vermelha, como no anúncio.",
    bridge: "Sente falta do carinho de antes? Na União dos Sete Nós, a fita vermelha do vídeo liga duas figuras que representam vocês. Dá pra preparar por conta própria.",
    image: "/amarracoes/sete-nos.webp",
  },
  homem: {
    headline: ["Homem também", "pode fazer?"],
    scene: "O ingresso guardado do show, um bilhete dobrado e rosas, como no anúncio.",
    bridge: "Pode, sim. A amarração da caixa começa com uma lembrança de vocês. No vídeo, era um ingresso de show. A sua pode ser um presente que você guardou.",
    image: "/amarracoes/ingresso.webp",
  },
} as const;

export type RitualKey = keyof typeof rituals;

type RitualPreviewContent = {
  tab: string;
  title: string;
  description: string;
  reader: {
    page: number;
    image: string;
    width: number;
    height: number;
    materials: string;
    steps: readonly [string, ...string[]];
  };
};

export const ritualPreviews: Record<RitualKey, RitualPreviewContent> = {
  morangos: {
    tab: "21 morangos",
    title: "Amarração dos 21 morangos",
    description: "Para quem terminou e ainda quer tentar de novo. Seu pedido é escrito à mão.",
    reader: {
      page: 9,
      image: "/amarracoes/pagina-9-trecho.webp",
      width: 1024,
      height: 600,
      materials: "21 morangos, pétalas de rosa, uma travessa lavável, papel e lápis. O mel é opcional.",
      steps: [
        "Lave os morangos e distribua os 21 na travessa.",
        "Escreva o pedido, dobre o papel e coloque-o sob a borda da travessa.",
      ],
    },
  },
  "sete-nos": {
    tab: "Sete nós",
    title: "União dos sete nós",
    description: "Pra quem sente saudade do carinho de antes. A fita une duas figuras que representam vocês.",
    reader: {
      page: 20,
      image: "/amarracoes/pagina-20-trecho.webp",
      width: 1024,
      height: 582,
      materials: "Duas figuras de cerâmica ou papel, fita vermelha, uma rosa e um prato.",
      steps: [
        "Coloque as figuras juntas no prato. Se vocês fizerem juntos, cada pessoa pode identificar a sua.",
        "Una as figuras com a fita e dê sete nós.",
      ],
    },
  },
  homem: {
    tab: "Duas lembranças",
    title: "Amarração da caixa com duas lembranças",
    description: "Pra quando o contato esfriou. Uma lembrança que seu amor te deu ou emprestou faz parte do preparo.",
    reader: {
      page: 13,
      image: "/amarracoes/pagina-13-trecho.webp",
      width: 1024,
      height: 562,
      materials: "Uma caixa de madeira, um tecido seu, uma lembrança cedida pela outra pessoa e uma vela vermelha com castiçal.",
      steps: ["Envolva a lembrança no seu tecido, coloque na caixa e feche."],
    },
  },
};

export function campaignRitual(value?: string | string[]): RitualKey | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return;
  const name = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[_\s]+/g, "-");
  if (name.includes("morango")) return "morangos";
  if (name.includes("sete-nos") || name.includes("7-nos") || name.includes("sozinha")) return "sete-nos";
  if (name.includes("homem") || name.includes("ingresso")) return "homem";
}

export const chapters = [
  {
    name: "Quero reatar",
    preview: "morangos",
    image: "/amarracoes/morangos-petalas.webp",
    examples: [
      "Amarração dos dois retratos dentro da maçã",
      "Amarração do retrato de Maria Padilha",
    ],
  },
  {
    name: "O contato esfriou",
    preview: "homem",
    image: "/amarracoes/editorial-caixa.webp",
    examples: [
      "Amarração das duas velas e do mel de Sete Saias",
      "Amarração da foto com Pombagira Dama da Noite",
    ],
  },
  {
    name: "Quero reacender",
    preview: "sete-nos",
    image: "/amarracoes/editorial-sete-nos.webp",
    examples: [
      "Amarração da vela de casal de Maria Padilha",
      "Coração de cera de Pombagira Cigana",
    ],
  },
] as const;

export const questions = [
  ["Homem também pode fazer?", "Pode. Escolha a amarração pelo que vocês estão vivendo, seja pra reatar, voltar a conversar ou reacender a relação."],
  ["Posso fazer pra alguém do mesmo gênero?", "Pode, sim. As amarrações são pra casais do mesmo gênero ou de gêneros diferentes."],
  ["Dá pra fazer por conta própria?", "Dá. Em cada amarração, o e-book mostra o que separar e como preparar. Você reúne os materiais à parte."],
  ["O que eu recebo na compra?", "Você recebe o e-book com as 21 amarrações completas, organizadas em três capítulos de sete práticas cada."],
  ["Como recebo o e-book?", "A Kiwify envia o acesso ao e-mail da compra depois que o pagamento é aprovado. Dá pra abrir o e-book no celular."],
  ["E se o e-book não for o que eu esperava?", "Você tem 7 dias a partir da compra pra ler o material e pedir reembolso pela Kiwify."],
  ["A amarração garante que a pessoa vai voltar?", "A decisão de voltar depende da vontade de vocês. O e-book reúne práticas espirituais voltadas à reconciliação e à união."],
] as const;
