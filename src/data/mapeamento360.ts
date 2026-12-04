export interface Frente360 {
  slug: string;
  nome: string;
  /** Linhas de destaque exibidas sob o nome. */
  detalhes: string[];
  /** Quando false, só há fotos de rua (sem panorâmica 360° completa). */
  panoramas: boolean;
  fotos: number;
}

export const frentes360: Frente360[] = [
  {
    slug: "01-ipojuca-orla",
    nome: "Ipojuca – Orla",
    detalhes: ["24 gravações · 18 h de captura · 190 km", "41.788 panorâmicas refinadas (13.504 × 6.752 px)"],
    panoramas: true,
    fotos: 5,
  },
  {
    slug: "02-ipojuca-sede",
    nome: "Ipojuca – Sede",
    detalhes: ["10 gravações · 7 h 24 de captura · 81 km", "15.616 panorâmicas refinadas"],
    panoramas: true,
    fotos: 5,
  },
  {
    slug: "03-ipojuca-nossa-senhora-do-o",
    nome: "Ipojuca – Nossa Senhora do Ó",
    detalhes: ["14 gravações · 15 h de captura · 157 km", "35.884 panorâmicas refinadas"],
    panoramas: true,
    fotos: 5,
  },
  { slug: "04-cuite", nome: "Cuité", detalhes: ["28,5 mil imagens 360° processadas"], panoramas: true, fotos: 5 },
  { slug: "05-pitimbu", nome: "Pitimbu", detalhes: ["30,6 mil imagens 360° processadas"], panoramas: true, fotos: 5 },
  {
    slug: "06-cabedelo",
    nome: "Cabedelo",
    detalhes: ["2.220 imagens de rua selecionadas e organizadas por rota"],
    panoramas: false,
    fotos: 5,
  },
  {
    slug: "07-maceio",
    nome: "Maceió",
    detalhes: ["+880 mil panorâmicas georreferenciadas · ~2.900 km de vias", "+430 gravações · fluxo com publicação no Mapillary"],
    panoramas: true,
    fotos: 5,
  },
];

export const outrasFrentes = [
  { nome: "Vitória de Santo Antão", detalhe: "52 gravações · 51 h 15 · 597 km · 180 mil capturas" },
  { nome: "Riacho da Cruz", detalhe: "5 gravações · 2 h · 36 km · 15,7 mil capturas" },
  { nome: "Messias Targino", detalhe: "4 gravações · 1 h 13 · 26 km · 7,8 mil capturas" },
  { nome: "João Pessoa (amostra)", detalhe: "1 gravação · 29 min · 9 km · 2,6 mil capturas" },
];

export const resumo360 = [
  { valor: "95 h", rotulo: "de captura com GPS em 110 gravações" },
  { valor: "~3.970 km", rotulo: "de vias percorridas" },
  { valor: "~1,28 mi", rotulo: "de imagens 360° (capturas e panorâmicas)" },
  { valor: "93.288", rotulo: "panorâmicas refinadas em Ipojuca (13.504 × 6.752 px)" },
];

export const caminho360 = (f: Frente360, n: number, tipo: "rua" | "pano" | "t" = "rua") =>
  `/360/${f.slug}-${n}${tipo === "pano" ? "-pano" : tipo === "t" ? "-t" : ""}.jpg`;
