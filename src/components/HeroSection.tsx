import { motion } from "framer-motion";
import { FileDown, Linkedin, Mail } from "lucide-react";
import { formatarHoras, totalArea, totalMinutos } from "@/data/voos";
import { resumoLidar } from "@/data/lidar";
import { resumo360 } from "@/data/mapeamento360";
import { trackEvent } from "@/lib/analytics";
import profileImage from "@/assets/profile.jpg";

const numeros = [
  { valor: formatarHoras(totalMinutos), rotulo: "de voo com drone", href: "#voos" },
  { valor: `≈ ${Math.round(totalArea).toLocaleString("pt-BR")} km²`, rotulo: "de área voada", href: "#voos" },
  { valor: resumoLidar[0].valor, rotulo: "com LiDAR", href: "#lidar" },
  { valor: resumo360[0].valor, rotulo: "de vias em 360°", href: "#mapeamento-360" },
];

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-primary/30 glow-effect">
              <img
                src={profileImage}
                alt="Jordy Jonathan Monteiro de Azevêdo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 rounded-full border border-primary/20 animate-pulse" />
          </motion.div>

          {/* Text Content */}
          <div className="text-center md:text-left flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-sm uppercase tracking-widest mb-4"
            >
              Analista em Geoprocessamento I
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6"
            >
              Jordy <span className="gradient-text">Monteiro</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed"
            >
              Drones, LiDAR, mapeamento 360° e SIG, do planejamento do voo à entrega
              dos dados, com automação em Python.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <a
                href="/curriculo-jordy-monteiro.pdf"
                download
                onClick={() => trackEvent("cv_download", { link_location: "inicio" })}
                className="btn-primary"
              >
                <FileDown size={20} />
                Baixar currículo
              </a>
              <a href="#contato" className="btn-outline">
                <Mail size={20} />
                Entrar em contato
              </a>
              <a
                href="https://www.linkedin.com/in/jordy-monteiro"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        >
          {numeros.map((n) => (
            <a
              key={n.rotulo}
              href={n.href}
              className="rounded-xl border border-border bg-card/50 px-4 py-4 text-center transition-colors hover:border-primary/50"
            >
              <span className="block font-display text-xl font-bold text-foreground md:text-2xl">{n.valor}</span>
              <span className="mt-1 block text-xs text-muted-foreground md:text-sm">{n.rotulo}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
