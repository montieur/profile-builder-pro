export interface Imagem360 {
  slug: string;
  n: number;
}

export interface Frente360 {
  slug: string;
  nome: string;
  /** Linhas de destaque exibidas sob o nome. */
  detalhes: string[];
  imagens: Imagem360[];
}

const cinco = (slug: string): Imagem360[] => [1, 2, 3, 4, 5].map((n) => ({ slug, n }));

export const frentes360: Frente360[] = [
  {
    slug: "ipojuca",
    nome: "Ipojuca",
    detalhes: [
      "48 gravações · 428 km percorridos (Orla, Sede e Nossa Senhora do Ó)",
      "93.288 panorâmicas refinadas (13.504 × 6.752 px)",
    ],
    imagens: [
      ...cinco("01-ipojuca-orla"),
      ...cinco("02-ipojuca-sede"),
      ...cinco("03-ipojuca-nossa-senhora-do-o"),
    ],
  },
  { slug: "04-cuite", nome: "Cuité", detalhes: ["28,5 mil imagens 360° processadas"], imagens: cinco("04-cuite") },
  { slug: "05-pitimbu", nome: "Pitimbu", detalhes: ["30,6 mil imagens 360° processadas"], imagens: cinco("05-pitimbu") },
  {
    slug: "07-maceio",
    nome: "Maceió",
    detalhes: ["+880 mil panorâmicas georreferenciadas · ~2.900 km de vias", "+430 gravações processadas"],
    imagens: cinco("07-maceio"),
  },
];

export const outrasFrentes = [
  { nome: "Vitória de Santo Antão", detalhe: "52 gravações · 597 km · 180 mil capturas" },
  { nome: "Riacho da Cruz", detalhe: "5 gravações · 36 km · 15,7 mil capturas" },
  { nome: "Messias Targino", detalhe: "4 gravações · 26 km · 7,8 mil capturas" },
];

export const resumo360 = [
  { valor: "~3.970 km", rotulo: "de vias percorridas" },
  { valor: "110", rotulo: "gravações com GPS registrado" },
  { valor: "~1,28 mi", rotulo: "de imagens 360° (capturas e panorâmicas)" },
  { valor: "93.288", rotulo: "panorâmicas refinadas em Ipojuca (13.504 × 6.752 px)" },
];

export const caminho360 = (i: Imagem360, tipo: "pano" | "t" = "pano") =>
  `/360/${i.slug}-${i.n}${tipo === "pano" ? "-pano" : "-t"}.jpg`;
