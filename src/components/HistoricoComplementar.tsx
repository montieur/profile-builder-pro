import { ChevronDown, History } from "lucide-react";

const certificacoes = [
  { nome: "ArcGIS Urban / Map Layer Basics / ArcGIS Online Basics", detalhe: "Esri Academy", ano: "2022" },
  { nome: "ArcGIS Enterprise: Architecting Your Deployment / Workflow Manager Advanced", detalhe: "Esri Academy", ano: "2022" },
  { nome: "Mapeamento Aéreo e Topografia com Drones", detalhe: "Udemy", ano: "2021" },
  { nome: "Creating Optimized Routes Using ArcGIS Pro / GIS Basics / Telling Stories with GIS Maps", detalhe: "Esri Academy", ano: "2020" },
  { nome: "Using GIS to Solve Problems / Getting Started with Spatial Analysis / ArcGIS Pro Basics", detalhe: "Esri Academy", ano: "2019" },
  { nome: "Trilhas de Aprendizagem em Geotecnologias e em Topografia (20h cada)", detalhe: "Instituto GEOeduc", ano: "2016–2017" },
];

const eventos = [
  { nome: "Séries MundoGEO e GEOeduc – fotogrametria com drones, topografia e inspeção de obra", detalhe: "Online", ano: "2016–2017" },
  { nome: "XVIII Simpósio Brasileiro de Sensoriamento Remoto", detalhe: "Santos/SP", ano: "2017" },
  { nome: "XVII Simpósio Internacional SELPER", detalhe: "Natal/RN", ano: "2016" },
  { nome: "XXVI Congresso Brasileiro de Cartografia e V Congresso Brasileiro de Geoprocessamento (44h)", detalhe: "Gramado/RS", ano: "2015" },
  { nome: "X Jornada de Educação em Sensoriamento Remoto no Âmbito do Mercosul", detalhe: "João Pessoa/PB", ano: "2015" },
  { nome: "X Semana de Ciência e Tecnologia do IFPB", detalhe: "João Pessoa/PB", ano: "2015" },
  { nome: "Monitoramento de Secas da América do Sul com Produtos de Sensoriamento Remoto", detalhe: "UFPB", ano: "2015" },
];

const Lista = ({ titulo, itens }: { titulo: string; itens: typeof certificacoes }) => (
  <div>
    <h4 className="mb-3 font-display text-base font-semibold">{titulo}</h4>
    <ul className="space-y-2">
      {itens.map((i) => (
        <li key={i.nome} className="flex items-start justify-between gap-3 text-sm">
          <span>
            <span className="text-foreground">{i.nome}</span>
            <span className="block text-xs text-muted-foreground">{i.detalhe}</span>
          </span>
          <span className="shrink-0 rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">{i.ano}</span>
        </li>
      ))}
    </ul>
  </div>
);

/** Registro de formação complementar mais antiga, recolhido para não poluir a página. */
const HistoricoComplementar = () => (
  <details className="group mt-10 rounded-xl border border-border bg-card/40">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-display font-semibold outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl [&::-webkit-details-marker]:hidden">
      <span className="flex items-center gap-2">
        <History size={20} className="text-primary" /> Histórico complementar
        <span className="text-xs font-normal text-muted-foreground">certificações e eventos anteriores</span>
      </span>
      <ChevronDown size={20} className="text-muted-foreground transition-transform group-open:rotate-180" />
    </summary>
    <div className="grid gap-8 border-t border-border px-5 py-6 md:grid-cols-2">
      <Lista titulo="Certificações anteriores" itens={certificacoes} />
      <Lista titulo="Eventos anteriores" itens={eventos} />
    </div>
  </details>
);

export default HistoricoComplementar;
