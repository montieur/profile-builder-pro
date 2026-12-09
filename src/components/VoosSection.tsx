import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Plane, Play, Ruler, X } from "lucide-react";
import { formatarArea, formatarHoras, totalArea, totalMinutos, voos, type Drone, type Voo } from "@/data/voos";

const LIMITE_MOBILE = 6;

type Filtro = "Todos" | Drone;
const filtros: Filtro[] = ["Todos", "Matrice 400", "Mavic 3E"];

const foto = (v: Voo, n: number, miniatura = false) => `/voos/${v.slug}-${n}${miniatura ? "-t" : ""}.jpg`;
const videoSrc = (v: Voo) => `/voos/${v.slug}.mp4`;

const minutosPorDrone = (d: Drone) => voos.filter((v) => v.drone === d).reduce((s, v) => s + v.minutos, 0);

/** Capa em vídeo: toca em loop, mudo, só enquanto está visível (e respeita "reduzir movimento"). */
const CapaVideo = ({ voo }: { voo: Voo }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={videoSrc(voo)}
      poster={foto(voo, voo.capa, true)}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className="h-full w-full object-cover"
    />
  );
};

/** Capa em slide: alterna as fotos com fade, só enquanto visível (e respeita "reduzir movimento"). */
const CapaSlides = ({ voo, indice }: { voo: Voo; indice: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(voo.capa);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    // atrasos diferentes por cartão para as trocas não acontecerem todas juntas
    const atraso = (indice % 4) * 700;
    let inicio: ReturnType<typeof setTimeout> | undefined;
    const parar = () => {
      clearTimeout(inicio);
      clearInterval(timer);
    };
    const io = new IntersectionObserver(
      ([entrada]) => {
        parar();
        if (!entrada.isIntersecting) return;
        inicio = setTimeout(() => {
          timer = setInterval(() => setAtual((n) => (n % voo.fotos) + 1), 3200);
        }, atraso);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      parar();
      io.disconnect();
    };
  }, [voo.fotos, indice]);

  return (
    <div ref={ref} className="relative h-full w-full">
      {Array.from({ length: voo.fotos }, (_, n) => (
        <img
          key={n}
          src={foto(voo, n + 1, true)}
          alt={n + 1 === voo.capa ? `Vista aérea de ${voo.nome}` : ""}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            n + 1 === atual ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
};

/** Visualizador em tela cheia: fotos do projeto e, quando existe, o vídeo. */
const Lightbox = ({ voo, onClose }: { voo: Voo; onClose: () => void }) => {
  const total = voo.fotos + (voo.video ? 1 : 0);
  // com vídeo, o slide 0 é o vídeo e os seguintes são as fotos 1..n
  const [i, setI] = useState(voo.video ? 0 : voo.capa - 1);
  const ehVideo = voo.video && i === 0;
  const numFoto = (idx: number) => (voo.video ? idx : idx + 1);

  const anterior = useCallback(() => setI((x) => (x - 1 + total) % total), [total]);
  const proxima = useCallback(() => setI((x) => (x + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") anterior();
      if (e.key === "ArrowRight") proxima();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [anterior, proxima, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Voo em ${voo.nome}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold font-display text-white">{voo.nome}</h3>
          <p className="text-xs text-white/60">
            {voo.drone} · {formatarHoras(voo.minutos)} de voo · {formatarArea(voo)} · {i + 1}/{total}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={24} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-16">
        <button
          onClick={(e) => {
            e.stopPropagation();
            anterior();
          }}
          aria-label="Anterior"
          className="absolute left-2 z-10 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-primary md:left-4"
        >
          <ChevronLeft size={26} />
        </button>

        {ehVideo ? (
          <video
            key="video"
            src={videoSrc(voo)}
            poster={foto(voo, voo.capa)}
            controls
            autoPlay
            muted
            loop
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-lg"
          />
        ) : (
          <img
            key={i}
            src={foto(voo, numFoto(i))}
            alt={`${voo.nome}: foto ${numFoto(i)} de ${voo.fotos}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full rounded-lg object-contain"
          />
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            proxima();
          }}
          aria-label="Próxima"
          className="absolute right-2 z-10 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-primary md:right-4"
        >
          <ChevronRight size={26} />
        </button>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto px-4 py-3" onClick={(e) => e.stopPropagation()}>
        {Array.from({ length: total }, (_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={voo.video && n === 0 ? "Vídeo" : `Foto ${numFoto(n)}`}
            className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-all md:h-14 md:w-20 ${
              n === i ? "border-primary opacity-100" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={foto(voo, voo.video && n === 0 ? voo.capa : numFoto(n), true)}
              alt=""
              className="h-full w-full object-cover"
            />
            {voo.video && n === 0 && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                <Play size={16} fill="currentColor" />
              </span>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

const VoosSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [verTodos, setVerTodos] = useState(false);
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const [aberto, setAberto] = useState<Voo | null>(null);
  const fechar = useCallback(() => setAberto(null), []);

  const lista = useMemo(() => (filtro === "Todos" ? voos : voos.filter((v) => v.drone === filtro)), [filtro]);
  const contagem = (f: Filtro) => (f === "Todos" ? voos.length : voos.filter((v) => v.drone === f).length);

  return (
    <section id="voos" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="section-container relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Experiência em <span className="gradient-text">Voo</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl -mt-6 mb-10 leading-relaxed">
            Mapeamento aerofotogramétrico com drones em projetos reais. Fotos e vídeos são dos próprios voos.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            <div className="card-glass text-center">
              <Clock className="mx-auto mb-2 text-primary" size={22} />
              <p className="text-4xl font-bold font-display gradient-text">{formatarHoras(totalMinutos)}</p>
              <p className="text-sm text-muted-foreground mt-1">de voo de captura</p>
            </div>
            <div className="card-glass text-center">
              <Ruler className="mx-auto mb-2 text-primary" size={22} />
              <p className="text-4xl font-bold font-display gradient-text">
                {"≈ " + Math.round(totalArea).toLocaleString("pt-BR")} km²
              </p>
              <p className="text-sm text-muted-foreground mt-1">de área voada</p>
            </div>
            <div className="card-glass text-center">
              <Plane className="mx-auto mb-2 text-primary" size={22} />
              <p className="text-4xl font-bold font-display gradient-text">{voos.length}</p>
              <p className="text-sm text-muted-foreground mt-1">projetos mapeados</p>
            </div>
            <div className="card-glass flex flex-col justify-center gap-4">
              {(["Matrice 400", "Mavic 3E"] as Drone[]).map((d) => (
                <div key={d}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium">{d}</span>
                    <span className="text-muted-foreground">{formatarHoras(minutosPorDrone(d))}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(minutosPorDrone(d) / totalMinutos) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por aeronave">
            {filtros.map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                aria-pressed={filtro === f}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  filtro === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {f} <span className="opacity-70">({contagem(f)})</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {lista.map((v, indice) => (
              <button
                key={v.slug}
                onClick={() => setAberto(v)}
                aria-label={`Abrir fotos e vídeo de ${v.nome}`}
                className={`${!verTodos && indice >= LIMITE_MOBILE ? "hidden md:block" : ""} group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_30px_hsl(210_100%_50%/0.2)]`}
              >
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  {v.video ? (
                    <CapaVideo voo={v} />
                  ) : (
                    <CapaSlides voo={v} indice={indice} />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                {v.video && (
                  <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-background/80 px-2 py-1 text-[11px] font-medium text-primary backdrop-blur border border-primary/30">
                    <Play size={11} fill="currentColor" /> vídeo
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                  <p className="font-display text-sm font-semibold text-white md:text-lg">{v.nome}</p>
                  <p className="text-[11px] text-white/75 md:text-xs">
                    {v.drone} · {formatarHoras(v.minutos)} · {formatarArea(v)}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {lista.length > LIMITE_MOBILE && (
            <button
              onClick={() => setVerTodos((v) => !v)}
              aria-expanded={verTodos}
              className="mt-5 w-full rounded-full border border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:hidden"
            >
              {verTodos ? "Ver menos" : `Ver todos os ${lista.length} projetos`}
            </button>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            Horas = tempo de captura registrado pelas imagens e sensores. Áreas voadas aproximadas, exceto onde indicado sem "≈".
          </p>
        </motion.div>
      </div>

      <AnimatePresence>{aberto && <Lightbox key={aberto.slug} voo={aberto} onClose={fechar} />}</AnimatePresence>
    </section>
  );
};

export default VoosSection;
