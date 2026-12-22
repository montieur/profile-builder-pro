// Grava o HTML completo de cada rota em dist/, para buscadores e robôs que não executam JavaScript.
// Roda dentro de `npm run build`, depois dos builds de cliente e de servidor.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const RAIZ = '<div id="root"></div>';
const modelo = readFileSync("dist/index.html", "utf8");

const trocar = (html, de, para) => {
  if (html.split(de).length !== 2) throw new Error(`Trecho não encontrado (ou repetido) no index.html: ${de}`);
  return html.replace(de, () => para);
};

const TITULO = /<title>.*?<\/title>/.exec(modelo)[0];
const CANONICAL = '<link rel="canonical" href="https://jordymonteiro.tec.br/" />';

const paginas = [
  { url: "/", arquivo: "index.html", cabecalho: (h) => h },
  {
    url: "/privacidade",
    arquivo: "privacidade.html",
    cabecalho: (h) =>
      trocar(
        trocar(h, TITULO, "<title>Política de Privacidade | Jordy Monteiro</title>"),
        CANONICAL,
        '<link rel="canonical" href="https://jordymonteiro.tec.br/privacidade" />',
      ),
  },
  {
    url: "/404",
    arquivo: "404.html",
    cabecalho: (h) =>
      trocar(
        trocar(h, TITULO, "<title>Página não encontrada | Jordy Monteiro</title>"),
        CANONICAL,
        '<meta name="robots" content="noindex" />',
      ),
  },
];

for (const { url, arquivo, cabecalho } of paginas) {
  const corpo = render(url);
  if (!corpo.includes("<h1")) throw new Error(`Pré-render vazio em ${url}`);
  writeFileSync(`dist/${arquivo}`, trocar(cabecalho(modelo), RAIZ, `<div id="root">${corpo}</div>`));
  console.log(`pré-render ${url} -> dist/${arquivo} (${corpo.length} caracteres)`);
}

rmSync("dist-ssr", { recursive: true, force: true });
