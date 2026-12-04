export type Drone = "Matrice 400" | "Mavic 3E";

export interface Voo {
  slug: string;
  nome: string;
  drone: Drone;
  /** tempo de captura registrado pelas imagens e sensores, em minutos */
  minutos: number;
  fotos: number;
  /** número (1..fotos) da foto usada na capa do cartão */
  capa: number;
  video: boolean;
}

export const voos: Voo[] = [
  { slug: "01-cabedelo", nome: "Cabedelo", drone: "Mavic 3E", minutos: 514, fotos: 5, capa: 1, video: true },
  { slug: "02-itapororoca", nome: "Itapororoca", drone: "Mavic 3E", minutos: 228, fotos: 5, capa: 4, video: false },
  { slug: "03-curral-de-cima", nome: "Curral de Cima", drone: "Mavic 3E", minutos: 23, fotos: 5, capa: 2, video: false },
  { slug: "04-borborema", nome: "Borborema", drone: "Mavic 3E", minutos: 85, fotos: 5, capa: 1, video: true },
  { slug: "05-barauna", nome: "Baraúna", drone: "Mavic 3E", minutos: 103, fotos: 5, capa: 5, video: true },
  { slug: "06-tenorio", nome: "Tenório", drone: "Mavic 3E", minutos: 90, fotos: 5, capa: 3, video: true },
  { slug: "07-sao-domingos", nome: "São Domingos", drone: "Mavic 3E", minutos: 77, fotos: 5, capa: 1, video: false },
  { slug: "08-coremas", nome: "Coremas", drone: "Mavic 3E", minutos: 333, fotos: 5, capa: 3, video: true },
  { slug: "09-sao-jose-de-princesa", nome: "São José de Princesa", drone: "Mavic 3E", minutos: 45, fotos: 5, capa: 4, video: false },
  { slug: "10-sao-sebastiao-do-umbuzeiro", nome: "São Sebastião do Umbuzeiro", drone: "Mavic 3E", minutos: 94, fotos: 5, capa: 1, video: false },
  { slug: "11-alcantil", nome: "Alcantil", drone: "Mavic 3E", minutos: 127, fotos: 5, capa: 3, video: false },
  { slug: "12-cuite", nome: "Cuite", drone: "Mavic 3E", minutos: 568, fotos: 5, capa: 2, video: false },
  { slug: "13-pitimbu", nome: "Pitimbu", drone: "Mavic 3E", minutos: 1150, fotos: 5, capa: 3, video: false },
  { slug: "14-camaragibe", nome: "Camaragibe", drone: "Matrice 400", minutos: 1843, fotos: 5, capa: 4, video: true },
  { slug: "15-vitoria-de-santo-antao", nome: "Vitória de Santo Antão", drone: "Matrice 400", minutos: 1241, fotos: 5, capa: 3, video: true },
  { slug: "16-ipojuca", nome: "Ipojuca", drone: "Matrice 400", minutos: 1880, fotos: 5, capa: 4, video: true },
  { slug: "17-inovacentro", nome: "Inovacentro", drone: "Matrice 400", minutos: 65, fotos: 5, capa: 3, video: false },
  { slug: "18-arcoverde", nome: "Arcoverde", drone: "Matrice 400", minutos: 815, fotos: 5, capa: 3, video: true },
];

export const formatarHoras = (minutos: number) =>
  `${Math.floor(minutos / 60)}h${String(minutos % 60).padStart(2, "0")}`;
