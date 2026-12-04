import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BarChart3, ClipboardList, Cpu, FileCheck, Plane } from "lucide-react";

const etapas = [
  { icone: ClipboardList, titulo: "Planejamento", texto: "Área, espaço aéreo, plano de voo e rotas de captura." },
  { icone: Plane, titulo: "Execução", texto: "Captura em campo com drone e mapeamento 360° com veículo." },
  { icone: Cpu, titulo: "Processamento", texto: "Ortofotos, MDT/MDS, nuvem de pontos e panorâmicas georreferenciadas." },
  { icone: BarChart3, titulo: "Análise", texto: "Análise espacial e controle de qualidade em SIG." },
  { icone: FileCheck, titulo: "Relatório de entrega", texto: "Produtos finais e relatório técnico para o cliente." },
];

const WorkflowSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="fluxo" className="relative">
      <div className="section-container relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Do planejamento à <span className="gradient-text">entrega</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl -mt-6 mb-10 leading-relaxed">
            Cuido do ciclo completo do levantamento, em drones e em mapeamento 360°.
          </p>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {etapas.map(({ icone: Icone, titulo, texto }, i) => (
              <motion.li
                key={titulo}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card-glass relative"
              >
                <span className="absolute right-4 top-3 font-display text-2xl font-bold text-primary/20">
                  {i + 1}
                </span>
                <Icone className="mb-3 text-primary" size={26} />
                <h3 className="font-display text-base font-semibold">{titulo}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{texto}</p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkflowSection;
