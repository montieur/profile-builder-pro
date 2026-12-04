import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import street360 from "@/assets/projects/street360.jpg";
import lidar from "@/assets/projects/lidar.jpg";
import studio from "@/assets/projects/studio.jpg";
import aeroplan from "@/assets/projects/aeroplan.jpg";
import gis from "@/assets/projects/gis.jpg";
import gestao360 from "@/assets/projects/gestao360.jpg";

type Project = {
  title: string;
  subtitle: string;
  image: string;
  /** "cover" para fotos/capturas; "contain" para diagramas e gráficos */
  fit: "cover" | "contain";
  description: string;
  highlight: string;
  tags: string[];
  repo: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "street360",
    subtitle: "Pipeline de mapeamento 360° urbano",
    image: street360,
    fit: "cover",
    description:
      "Do vídeo de seis câmeras ao panorama geotagueado: costura própria de panoramas equirretangulares, pose RTK por frame, validação do conjunto bruto e refinamento pelo eixo da via, com camadas de QA prontas para SIG (cobertura, redundância e km por via). Roda em lote, com retomada.",
    highlight: "Usado em levantamentos municipais reais: centenas de quilômetros e mais de 300 mil panoramas.",
    tags: ["Python", "RTK/GNSS", "GeoPackage", "Processamento em lote"],
    repo: "https://github.com/montieur/street360",
  },
  {
    title: "lidar-building-floors",
    subtitle: "Pavimentos de edificações por LiDAR",
    image: lidar,
    fit: "contain",
    description:
      "Estima altura e número de pavimentos a partir de LiDAR (MDT/MDS), pegadas de edificações e imagens 360°, gerando um polígono por pavimento. Inclui ferramenta QGIS para a validação humana.",
    highlight:
      "Piloto de 50 ha com cerca de 2.500 edificações: 70,5% de acerto exato e 97,9% a ±1 pavimento. A triagem por concordância direciona a revisão humana.",
    tags: ["Python", "LiDAR", "QGIS", "Cadastro técnico"],
    repo: "https://github.com/montieur/lidar-building-floors",
  },
  {
    title: "Drone Photogrammetry Studio",
    subtitle: "Fotogrametria com OpenDroneMap, nativa no Windows",
    image: studio,
    fit: "cover",
    description:
      "Interface web passo a passo que roda o OpenDroneMap sem Docker, WSL ou máquina virtual: pontos de controle, RTK, ortomosaico, MDS, MDT, nuvem de pontos e relatório de precisão pelas normas brasileiras (ET-CQDG / PEC-PCD).",
    highlight: "Exemplo documentado: nuvem de 25 milhões de pontos, 412 fotos e 7 pontos de controle.",
    tags: ["OpenDroneMap", "Python", "PEC-PCD", "RTK"],
    repo: "https://github.com/montieur/drone-photogrammetry-studio",
  },
  {
    title: "AeroPlan",
    subtitle: "Planejador de voo fotogramétrico",
    image: aeroplan,
    fit: "cover",
    description:
      "Importa KML, KMZ, GeoJSON e SHP, verifica o espaço aéreo, estima GSD, imagens, pontos LiDAR e dias de campanha, analisa o clima de 14 dias e encontra bases RBMC (IBGE) e GEODNET até 50 km da área. Exporta PDF, KML para o DJI Pilot 2 e GeoPackage.",
    highlight: "Do planejamento à base RTK em um só fluxo, em SIRGAS 2000 / UTM.",
    tags: ["JavaScript", "Python", "RBMC / GEODNET", "SIRGAS 2000"],
    repo: "https://github.com/montieur/aeroplan-photogrammetry-planner",
  },
  {
    title: "GIS Comercial",
    subtitle: "Municípios do Brasil",
    image: gis,
    fit: "cover",
    description:
      "Mapa web que entrega, para qualquer município, a área urbana (setores censitários IBGE 2022) e as vias transitáveis (OpenStreetMap), com relatório em PDF e arquivos Shapefile e KMZ. É a base de quantitativos para orçar mapeamento 360° com veículo. Instalável no celular (PWA).",
    highlight: "Municípios fora da base são gerados sob demanda, pelo mesmo método.",
    tags: ["IBGE", "OpenStreetMap", "PWA", "Shapefile"],
    repo: "https://github.com/montieur/gis-comercial",
    demo: "https://montieur.github.io/gis-comercial/",
  },
  {
    title: "Gestão 360 Workstation",
    subtitle: "Plugin PyQGIS para auditoria de imagens 360°",
    image: gestao360,
    fit: "contain",
    description:
      "Painel integrado ao QGIS para calcular a quilometragem líquida mapeada, controlar o progresso por grids de 250 m² persistentes em GeoPackage (check/uncheck), validar geometria e CRS antes de processar e remover redundâncias em lote.",
    highlight: "Automação do controle de qualidade de coletas 360° direto no QGIS.",
    tags: ["PyQGIS", "Python", "GeoPackage", "QGIS"],
    repo: "https://github.com/montieur/QGIS-Gestao360",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projetos" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Projetos <span className="gradient-text">Autorais</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl -mt-6 mb-10 leading-relaxed">
            Ferramentas que desenvolvi e publiquei no GitHub para automatizar fluxos de geoprocessamento,
            fotogrametria e mapeamento 360°.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
                className="card-glass flex flex-col"
              >
                <div className="aspect-video rounded-lg overflow-hidden bg-background/60 border border-border mb-5">
                  <img
                    src={project.image}
                    alt={`${project.title}: ${project.subtitle}`}
                    loading="lazy"
                    className={`w-full h-full ${project.fit === "cover" ? "object-cover" : "object-contain"}`}
                  />
                </div>

                <h3 className="text-xl font-semibold font-display">{project.title}</h3>
                <p className="text-primary text-sm font-medium mb-3">{project.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>

                <p className="text-sm text-foreground/90 border-l-2 border-primary pl-3 mb-4">{project.highlight}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="skill-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Github size={16} /> Código no GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <ExternalLink size={16} /> Abrir o mapa
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
