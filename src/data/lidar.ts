export interface ImagemLidar {
  arquivo: string;
  legenda: string;
}

export interface ProjetoLidar {
  slug: string;
  nome: string;
  area: string;
  /** Linhas de destaque exibidas sob o nome. */
  detalhes: string[];
  /** Controle de qualidade informado no relatório de entrega. */
  verificacao: string;
  imagens: ImagemLidar[];
}

const img = (arquivo: string, legenda: string): ImagemLidar => ({ arquivo, legenda });

export const projetosLidar: ProjetoLidar[] = [
  {
    slug: "ipojuca",
    nome: "Ipojuca",
    area: "47,24 km²",
    detalhes: ["47 conjuntos / 50 faixas de voo", "120 m AGL · sobreposição 70% / 70%"],
    verificacao: "RMSE vertical de 15,5 cm em 11 pontos de checagem RTK",
    imagens: [
      img("ipojuca-1", "Nuvem de pontos em cores reais"),
      img("ipojuca-2", "Nuvem classificada em 3D"),
      img("ipojuca-3", "Nuvem classificada em vista de topo"),
      img("ipojuca-4", "Faixas de voo LiDAR"),
    ],
  },
  {
    slug: "camaragibe",
    nome: "Camaragibe",
    area: "55,50 km²",
    detalhes: ["1,56 bilhão de pontos (≈ 28 pts/m²)", "120 m AGL · sobreposição 60% / 60%"],
    verificacao: "RMSE planimétrico de 10,9 cm em 31 pontos de checagem GNSS",
    imagens: [
      img("camaragibe-1", "Recorte de 240 × 240 m · nuvem em cores reais (~1,2 milhão de pontos)"),
      img("camaragibe-2", "Mesmo recorte · nuvem classificada em 3D"),
      img("camaragibe-3", "Mesmo recorte · classificada, vista de topo"),
      img("camaragibe-4", "Classe solo (11% dos pontos)"),
      img("camaragibe-5", "Classe vegetação (65% dos pontos)"),
      img("camaragibe-6", "Classe edificações (21% dos pontos)"),
      img("camaragibe-7", "MDT · modelo digital de terreno (0,50 m)"),
      img("camaragibe-8", "MDS · modelo digital de superfície (0,50 m)"),
      img("camaragibe-9", "Curvas de nível de 0,50 m (mestras a cada 1 m) sobre o relevo"),
      img("camaragibe-10", "Área total · nuvem classificada em 3D"),
      img("camaragibe-11", "Área total · MDT"),
      img("camaragibe-12", "Área total · relevo sombreado"),
    ],
  },
  {
    slug: "vitoria",
    nome: "Vitória de Santo Antão",
    area: "47,10 km²",
    detalhes: ["8 missões independentes", "≈ 90 a 165 m AGL · sobreposição 80% / 60%"],
    verificacao: "100% de solução RTK fixa · nominal de 3 cm vertical e 4 cm horizontal a 120 m",
    imagens: [
      img("vitoria-1", "Nuvem classificada em 3D"),
      img("vitoria-2", "Nuvem classificada em 3D (detalhe)"),
      img("vitoria-3", "Nuvem sobre ortomosaico"),
      img("vitoria-4", "Nuvem no DJI Terra"),
    ],
  },
];

export const resumoLidar = [
  { valor: "149,8 km²", rotulo: "perfilados com LiDAR" },
  { valor: "3", rotulo: "municípios: Ipojuca, Camaragibe e Vitória de Santo Antão" },
  { valor: "1,56 bi", rotulo: "de pontos só em Camaragibe (≈ 28 pts/m²)" },
  { valor: "LAZ 1.4", rotulo: "nuvem classificada no padrão ASPRS" },
];

export const caminhoLidar = (i: ImagemLidar, miniatura = false) => `/lidar/${i.arquivo}${miniatura ? "-t" : ""}.jpg`;
