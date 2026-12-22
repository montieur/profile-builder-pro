// Gera public/curriculo-jordy-monteiro.pdf a partir de curriculo.html.
// Uso: node curriculo/gerar.cjs  (requer Playwright com Chromium)
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(__dirname, "curriculo.html"));
  await page.pdf({
    path: path.join(__dirname, "../public/curriculo-jordy-monteiro.pdf"),
    preferCSSPageSize: true,
    tagged: true,
  });
  await browser.close();
})();
