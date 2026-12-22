import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Drones & Fotogrametria",
    skills: ["Pilotagem de RPAS", "Planejamento de Voos", "Metashape", "Drone2Map", "OpenDroneMap", "Ortofotos", "Relatórios PEC-PCD"],
  },
  {
    title: "LiDAR & Posicionamento",
    skills: ["LiDAR aerotransportado", "Classificação de nuvem de pontos", "MDT/MDS", "Curvas de nível", "RTK/PPK (RBMC, NTRIP)", "GPS/GNSS"],
  },
  {
    title: "Mapeamento 360°",
    skills: ["Captura com veículo", "Panorâmicas georreferenciadas", "Pipeline 360° com pose RTK", "Controle de qualidade de coleta"],
  },
  {
    title: "SIG & Plataforma ESRI",
    skills: ["QGIS", "ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "ArcGIS Survey123", "SIG Web", "Análise Espacial", "Cartografia Digital"],
  },
  {
    title: "Programação & Automação",
    skills: ["Python", "PyQGIS", "JavaScript", "Processamento em Lote", "GeoPackage", "Git e GitHub", "Dados Abertos (IBGE, OSM)"],
  },
  {
    title: "Análise & Gestão",
    skills: ["Sensoriamento Remoto", "Cobertura Vegetal", "Análise Multitemporal", "Gestão de Projetos", "Gestão de Riscos"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="habilidades" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="section-container relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">Habilidades</span> Técnicas
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
                className="card-glass"
              >
                <h3 className="text-lg font-semibold font-display mb-4 text-primary">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
