// Captura de Egi Master (pantalla de inicio) para el portfolio, en formato móvil.
// Usa la GPU real (Babylon.js necesita WebGL de verdad).
// Uso: node capturar-juego.mjs <salida.png> [esperaMs]
import { chromium } from "playwright-core";

const [salida = "egi.png", espera = "9000"] = process.argv.slice(2);
const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist", "--mute-audio"],
});
const page = await browser.newPage({
  locale: "es-ES",
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
page.on("pageerror", (e) => console.log("ERR", e.message));
await page.goto("https://mohasb.github.io/egi-master/", { waitUntil: "networkidle" });
await page.waitForTimeout(Number(espera));
await page.screenshot({ path: salida });
await browser.close();
