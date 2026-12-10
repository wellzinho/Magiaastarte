export const rituals = {
  geral: {
    headline: ["Qual amarração combina", "com a sua história?"],
    bridge: "Vocês terminaram, a conversa esfriou ou o carinho mudou? Abra o capítulo que combina com o seu momento. Você pode ler a prática da maçã inteira antes de escolher.",
    image: "/amarracoes/rosa-em-veludo.webp",
    scene: "",
    sample: "maca",
  },
  reatar: {
    headline: ["Quer reatar", "com seu amor?"],
    bridge: "Depois do término, por onde começar? O primeiro capítulo reúne sete amarrações para esse momento. Leia a dos dois retratos dentro da maçã e veja o que você faria em casa.",
    image: "/amarracoes/rosa-em-veludo.webp",
    scene: "Rosa vermelha sobre veludo bordô.",
    sample: "maca",
  },
  maca: {
    headline: ["Duas fotos dentro", "de uma maçã?"],
    bridge: "No capítulo para quem quer reatar, os retratos de vocês ficam frente a frente, presos por uma fita vermelha. Leia a página 5 inteira, dos materiais ao último passo.",
    image: "/amarracoes/maca-retratos.webp",
    scene: "Dois retratos ao lado de uma maçã, uma fita e uma rosa vermelha.",
    sample: "maca",
  },
  morangos: {
    headline: ["Quer seu amor", "de volta?"],
    scene: "Morangos e pétalas vermelhas na bandeja do anúncio, com um papel dobrado.",
    bridge: "Na amarração dos 21 morangos do vídeo, você escreve o que gostaria de viver de novo com seu amor. Veja como o preparo começa.",
    image: "/amarracoes/morangos.webp",
    sample: "morangos",
  },
  "sete-nos": {
    headline: ["Quer reacender", "a relação de vocês?"],
    scene: "Duas silhuetas de papel ligadas por uma fita vermelha, como no anúncio.",
    bridge: "Sente falta do carinho de antes? Na União dos Sete Nós, a fita vermelha do vídeo liga duas figuras que representam vocês. Dá pra preparar por conta própria.",
    image: "/amarracoes/sete-nos.webp",
    sample: "sete-nos",
  },
  homem: {
    headline: ["Quer ela", "de volta?"],
    scene: "O ingresso guardado do show, um bilhete dobrado e rosas, como no anúncio.",
    bridge: "Homem também pode fazer. Lembra do ingresso do show? Na amarração da caixa, você usa uma lembrança que ela te deu. Veja o começo da prática na página 13.",
    image: "/amarracoes/ingresso.webp",
    sample: "homem",
  },
} as const;

export type EntryKey = keyof typeof rituals;
export type RitualKey = (typeof rituals)[EntryKey]["sample"];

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
    fullPage?: { image: string; height: number; timing: string; closing: string };
  };
};

export const ritualPreviews: Record<RitualKey, RitualPreviewContent> = {
  maca: {
    tab: "Dois retratos na maçã",
    title: "Amarração dos dois retratos dentro da maçã",
    description: "A primeira prática do capítulo para quem quer reatar. As duas fitas têm funções diferentes.",
    reader: {
      page: 5,
      image: "/amarracoes/pagina-5-trecho.webp",
      width: 1024,
      height: 600,
      materials: "1 maçã vermelha, 2 fotos pequenas, 2 fitas vermelhas, 1 rosa vermelha, mel, prato e vela vermelha com castiçal.",
      steps: [
        "Corte uma tampa na maçã e retire polpa suficiente para as fotos.",
        "Junte os retratos frente a frente. Dê sete nós com a primeira fita.",
        "Coloque as fotos na maçã com as pétalas e um pouco de mel.",
        "Recoloque a tampa, prenda a fruta com a segunda fita e apoie no prato.",
        "Acenda a vela em separado e faça seu pedido a Pombagira.",
      ],
      fullPage: {
        image: "/amarracoes/pagina-5-completa.webp",
        height: 1536,
        timing: "O registro não indica dia nem lua.",
        closing: "Apague a vela. Retire fotos e fitas antes de descartar a fruta e as pétalas.",
      },
    },
  },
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

export function campaignRitual(value?: string | string[]): Exclude<EntryKey, "geral"> | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return;
  const name = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[_\s]+/g, "-");
  if (/(?:^|[^a-z])maca(?:s|zinha)?(?:[^a-z]|$)|dois-?retratos/.test(name)) return "maca";
  if (name.includes("morango")) return "morangos";
  if (name.includes("sete-nos") || name.includes("7-nos") || name.includes("sozinha")) return "sete-nos";
  if (name.includes("homem") || name.includes("ingresso") || name.includes("quer-ela-de-volta")) return "homem";
  if (name.includes("reatar")) return "reatar";
}

export const chapters = [
  {
    name: "Quero reatar",
    samples: ["maca", "morangos"],
    image: "/amarracoes/maca-retratos.webp",
    examples: [
      "Amarração do retrato de Maria Padilha",
      "Amarração das duas maçãs da Cigana da Estrada",
    ],
  },
  {
    name: "O contato esfriou",
    samples: ["homem"],
    image: "/amarracoes/editorial-caixa.webp",
    examples: [
      "Amarração das duas velas e do mel de Sete Saias",
      "Amarração da foto com Pombagira Dama da Noite",
    ],
  },
  {
    name: "Quero reacender",
    samples: ["sete-nos"],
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
