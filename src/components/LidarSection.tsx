import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Layers } from "lucide-react";
import { caminhoLidar, projetosLidar, resumoLidar } from "@/data/lidar";

const LIMITE_MOBILE = 4;

const LidarSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [indice, setIndice] = useState(0);
  const [foto, setFoto] = useState(0);
  const [verTodas, setVerTodas] = useState(false);
  const projeto = projetosLidar[indice];
  const atual = projeto.imagens[foto];

  const escolher = (i: number) => {
    setIndice(i);
    setFoto(0);
  };

  return (
    <section id="lidar" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="section-container relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            LiDAR <span className="gradient-text">Aerotransportado</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl -mt-6 mb-10 leading-relaxed">
            Perfilamento a laser com DJI Matrice 400 e Zenmuse L3, com posicionamento direto por RTK em rede (NTRIP).
            A nuvem de pontos classificada gera MDT, MDS e curvas de nível para cada projeto.
          </p>

          <div className="grid gap-4 mb-10 sm:grid-cols-3">
            {resumoLidar.map((r) => (
              <div key={r.valor} className="card-glass text-center">
                <p className="text-2xl font-bold font-display gradient-text md:text-3xl">{r.valor}</p>
                <p className="text-xs text-muted-foreground mt-1 md:text-sm">{r.rotulo}</p>
              </div>
            ))}
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Escolher projeto LiDAR">
            {projetosLidar.map((p, i) => (
              <button
                key={p.slug}
                onClick={() => escolher(i)}
                aria-pressed={i === indice}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  i === indice
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {p.nome}
              </button>
            ))}
          </div>

          <div className="mb-4">
            <h3 className="font-display text-xl font-semibold">
              {projeto.nome} <span className="text-primary">· {projeto.area}</span>
            </h3>
            <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
              {projeto.detalhes.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <Layers size={13} className="shrink-0 text-primary" /> {d}
                </li>
              ))}
            </ul>
          </div>

          <figure>
            <div className="flex h-[280px] items-center justify-center overflow-hidden rounded-xl border border-border bg-black/40 sm:h-[380px] md:h-[480px]">
              <img
                key={atual.arquivo}
                src={caminhoLidar(atual)}
                alt={`${projeto.nome} – ${atual.legenda}`}
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">{atual.legenda}</figcaption>
          </figure>

          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 md:gap-3">
            {projeto.imagens.map((im, i) => (
              <button
                key={im.arquivo}
                onClick={() => setFoto(i)}
                aria-label={`${projeto.nome} – ${im.legenda}`}
                aria-pressed={i === foto}
                className={`${!verTodas && i >= LIMITE_MOBILE && i !== foto ? "hidden sm:block" : ""} aspect-square overflow-hidden rounded-lg border-2 bg-black/40 transition-all ${
                  i === foto ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={caminhoLidar(im, true)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          {projeto.imagens.length > LIMITE_MOBILE && (
            <button
              onClick={() => setVerTodas((v) => !v)}
              aria-expanded={verTodas}
              className="mt-3 w-full rounded-full border border-border py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground sm:hidden"
            >
              {verTodas ? "Ver menos imagens" : `Ver todas as ${projeto.imagens.length} imagens`}
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default LidarSection;
