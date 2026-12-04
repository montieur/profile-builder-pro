import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, Move, Route } from "lucide-react";
import { caminho360, frentes360, outrasFrentes, resumo360 } from "@/data/mapeamento360";

/** Panorâmica 360° arrastável: a imagem cobre a volta completa, então rola em laço. */
const Panorama = ({ src, alt }: { src: string; alt: string }) => {
  const caixa = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [largura, setLargura] = useState(0);
  const [arrastando, setArrastando] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [interagiu, setInteragiu] = useState(false);
  const inicio = useRef({ x: 0, offset: 0 });
  const reduzido = useRef(false);

  useEffect(() => {
    reduzido.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = caixa.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // largura renderizada da imagem (altura do contêiner × proporção)
  useEffect(() => {
    setOffset(0);
    const img = new Image();
    img.onload = () => {
      const el = caixa.current;
      if (el) setLargura((el.clientHeight * img.naturalWidth) / img.naturalHeight);
    };
    img.src = src;
  }, [src]);

  // rotação automática lenta até o usuário interagir
  useEffect(() => {
    if (!visivel || interagiu || arrastando || reduzido.current || !largura) return;
    let raf = 0;
    let anterior = performance.now();
    const passo = (t: number) => {
      const dt = t - anterior;
      anterior = t;
      setOffset((o) => (o - dt * 0.02) % largura);
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [visivel, interagiu, arrastando, largura]);

  const mover = (dx: number) => setOffset((o) => (largura ? (o + dx) % largura : o));

  return (
    <div
      ref={caixa}
      role="img"
      aria-label={`${alt}. Arraste para girar a panorâmica 360°.`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { setInteragiu(true); mover(60); }
        if (e.key === "ArrowRight") { setInteragiu(true); mover(-60); }
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        inicio.current = { x: e.clientX, offset };
        setArrastando(true);
        setInteragiu(true);
      }}
      onPointerMove={(e) => {
        if (arrastando && largura) setOffset((inicio.current.offset + (e.clientX - inicio.current.x)) % largura);
      }}
      onPointerUp={() => setArrastando(false)}
      onPointerCancel={() => setArrastando(false)}
      className={`relative h-[260px] w-full select-none overflow-hidden rounded-xl border border-border bg-card outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-[340px] md:h-[400px] ${
        arrastando ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{
        backgroundImage: `url(${src})`,
        backgroundSize: "auto 100%",
        backgroundRepeat: "repeat-x",
        backgroundPosition: `${offset}px center`,
        touchAction: "pan-y",
      }}
    >
      <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/80 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
        <Move size={13} /> 360° · arraste para girar
      </span>
    </div>
  );
};

const Mapeamento360Section = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [indiceFrente, setIndiceFrente] = useState(0);
  const [foto, setFoto] = useState(1);
  const frente = frentes360[indiceFrente];

  const escolherFrente = (i: number) => {
    setIndiceFrente(i);
    setFoto(1);
  };

  return (
    <section id="mapeamento-360" className="relative">
      <div className="section-container relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Mapeamento Terrestre <span className="gradient-text">360°</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl -mt-6 mb-10 leading-relaxed">
            Levantamento de vias com Mosaic M51 (6 câmeras, GPS externo a 10 Hz, vídeo a 120 Mbps) montado em
            veículo, gerando panorâmicas 360° georreferenciadas. Cada imagem carrega posição e orientação
            (X, Y, Z, roll, pitch, yaw).
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10 lg:grid-cols-4">
            {resumo360.map((r) => (
              <div key={r.valor} className="card-glass text-center">
                <p className="text-2xl font-bold font-display gradient-text md:text-3xl">{r.valor}</p>
                <p className="text-xs text-muted-foreground mt-1 md:text-sm">{r.rotulo}</p>
              </div>
            ))}
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Escolher frente de captura">
            {frentes360.map((f, i) => (
              <button
                key={f.slug}
                onClick={() => escolherFrente(i)}
                aria-pressed={i === indiceFrente}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  i === indiceFrente
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {f.nome}
              </button>
            ))}
          </div>

          <div className="mb-4">
            <h3 className="font-display text-xl font-semibold">{frente.nome}</h3>
            <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
              {frente.detalhes.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <Route size={13} className="shrink-0 text-primary" /> {d}
                </li>
              ))}
            </ul>
          </div>

          {frente.panoramas ? (
            <Panorama src={caminho360(frente, foto, "pano")} alt={`${frente.nome} – panorâmica ${foto}`} />
          ) : (
            <img
              src={caminho360(frente, foto)}
              alt={`${frente.nome} – vista ${foto}`}
              loading="lazy"
              className="h-[260px] w-full rounded-xl border border-border object-cover sm:h-[340px] md:h-[400px]"
            />
          )}

          <div className="mt-3 grid grid-cols-5 gap-2 md:gap-3">
            {Array.from({ length: frente.fotos }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setFoto(n)}
                aria-label={`${frente.nome} – ${frente.panoramas ? "panorâmica" : "vista"} ${n}`}
                aria-pressed={n === foto}
                className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all ${
                  n === foto ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={caminho360(frente, n, "t")} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
              <Camera size={18} className="text-primary" /> Outras frentes de captura
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {outrasFrentes.map((o) => (
                <div key={o.nome} className="card-glass !p-4">
                  <p className="font-medium">{o.nome}</p>
                  <p className="text-sm text-muted-foreground">{o.detalhe}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Mapeamento360Section;
