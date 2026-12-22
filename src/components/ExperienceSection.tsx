import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { resumoLidar } from "@/data/lidar";
import { resumo360 } from "@/data/mapeamento360";

const experiences = [
  {
    title: "Analista em Geoprocessamento I",
    company: "Tecgeo - Tecnologia em Geoprocessamento",
    location: "João Pessoa, Paraíba",
    period: "Abril de 2025 – Atual",
    type: "Tempo integral",
    current: true,
    description: "Levantamentos com drone, LiDAR e mapeamento 360°, do planejamento à entrega em SIG e SIG Web.",
    itens: [
      `Perfilamento LiDAR aerotransportado de ${resumoLidar[0].valor} em três municípios, com geração de MDT, MDS e curvas de nível.`,
      `Desenvolvimento e implementação da solução de mapeamento terrestre 360°, com ${resumo360[0].valor} de vias percorridas e panorâmicas georreferenciadas integradas a sistemas geográficos.`,
      "Planejamento e pilotagem de drones, com processamento em Metashape e Drone2Map.",
      "Atividades em SIG, topografia e Plataforma ESRI.",
    ],
  },
  {
    title: "Auxiliar de Processamento de Dados",
    company: "Tecgeo - Tecnologia em Geoprocessamento",
    location: "João Pessoa, Paraíba",
    period: "Junho de 2021 – Março de 2025",
    type: "Tempo integral",
    current: false,
    description: "Planejamento e execução de voos com drone e processamento das imagens em Metashape e Drone2Map. Produção em SIG e SIG Web na Plataforma ESRI e apoio em topografia.",
  },
  {
    title: "Auxiliar de Processamento de Dados (Estágio)",
    company: "Tecgeo - Tecnologia em Geoprocessamento",
    location: "João Pessoa, Paraíba",
    period: "Agosto de 2018 – Agosto de 2020",
    type: "Estágio",
    current: false,
    description: "Apoio em SIG, aerofotogrametria e topografia, com uso da Plataforma ESRI.",
  },
  {
    title: "Analista em Geoprocessamento (Estágio)",
    company: "Premier Consultoria",
    location: "João Pessoa, Paraíba",
    period: "Abril de 2018 – Agosto de 2018",
    type: "Estágio",
    current: false,
    description: "Mapas de rotas escolares rurais de Pernambuco e composição de custo por município.",
  },
  {
    title: "Analista em Geoprocessamento",
    company: "AeroRobot",
    location: "João Pessoa, Paraíba",
    period: "Outubro de 2014 – Agosto de 2018",
    type: "Freelancer",
    current: false,
    description: "Instrução no software PhotoScan/Metashape e processamento de imagens aerofotogramétricas de drone.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experiencia" className="relative">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Experiência <span className="gradient-text">Profissional</span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 md:left-8 top-6 w-3 h-3 rounded-full -translate-x-1/2 ${
                      exp.current
                        ? "bg-primary glow-effect"
                        : "bg-muted-foreground"
                    }`}
                  />

                  <div className="card-glass hover:border-primary/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold font-display mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      {exp.current && (
                        <span className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                          Atual
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">
                      {exp.description}
                    </p>
                    {exp.itens && (
                      <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-primary">
                        {exp.itens.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
