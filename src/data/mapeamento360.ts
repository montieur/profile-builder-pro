export interface Imagem360 {
  slug: string;
  n: number;
}

export interface Frente360 {
  slug: string;
  nome: string;
  imagens: Imagem360[];
}

const cinco = (slug: string): Imagem360[] => [1, 2, 3, 4, 5].map((n) => ({ slug, n }));

export const frentes360: Frente360[] = [
  {
    slug: "ipojuca",
    nome: "Ipojuca",
    imagens: [
      ...cinco("01-ipojuca-orla"),
      ...cinco("02-ipojuca-sede"),
      ...cinco("03-ipojuca-nossa-senhora-do-o"),
    ],
  },
  { slug: "04-cuite", nome: "Cuité", imagens: cinco("04-cuite") },
  { slug: "05-pitimbu", nome: "Pitimbu", imagens: cinco("05-pitimbu") },
  {
    slug: "07-maceio",
    nome: "Maceió",
    imagens: cinco("07-maceio"),
  },
];

export const resumo360 = [
  { valor: "~3.970 km", rotulo: "de vias percorridas" },
  { valor: "~1,28 milhão", rotulo: "de imagens 360° (capturas e panorâmicas)" },
  { valor: "X Y Z · R P Y", rotulo: "posição e orientação registradas em cada panorâmica" },
];

export const caminho360 = (i: Imagem360, tipo: "pano" | "t" = "pano") =>
  `/360/${i.slug}-${i.n}${tipo === "pano" ? "-pano" : "-t"}.jpg`;
