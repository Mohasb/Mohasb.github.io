// Capturas de Be Water y Pocopescas para el portfolio.
// Abre la web publicada en modo demo: vacía la URL de Supabase en el JS al vuelo,
// así no toca datos reales ni suma visitas a las analíticas.
// Uso: node capturar-personales.mjs <bewater|pocopescas> <ruta-hash> <salida.png> [oscuro]
import { chromium } from "playwright-core";

const APPS = {
  bewater: { url: "https://mohasb.github.io/BeWater/", supa: "https://jtvetcbmnibmhiddptlc.supabase.co" },
  pocopescas: { url: "https://mohasb.github.io/PocoPescas/", supa: "https://jgevimqypccrtqmugwnh.supabase.co" },
};
const [app, ruta = "", salida = "shot.png", tema] = process.argv.slice(2);
const A = APPS[app];

const browser = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await browser.newContext({
  locale: "es-ES", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
  isMobile: true, hasTouch: true, serviceWorkers: "block",
  colorScheme: tema === "oscuro" ? "dark" : "light",
  geolocation: { latitude: 38.535, longitude: -0.131 }, permissions: ["geolocation"],
});
await ctx.route(/\.js(\?.*)?$/, async (route) => {
  if (!route.request().url().startsWith(A.url)) return route.continue();
  const r = await route.fetch();
  const body = (await r.text()).split(A.supa).join("");
  route.fulfill({ response: r, body });
});
const page = await ctx.newPage();
page.setDefaultTimeout(30000);
await page.goto(A.url, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
if (process.env.LOGIN !== "no") {
  const user = page.locator('input[type="text"], input[type="email"], input[autocomplete="username"]').first();
  if (await user.count()) {
    await user.fill("demo");
    await page.locator('input[type="password"]').first().fill("demo");
    await page.locator('input[type="password"]').first().press("Enter");
    await page.waitForTimeout(3000);
  }
}
if (ruta) { await page.goto(A.url + ruta, { waitUntil: "networkidle" }); }
await page.waitForTimeout(4000);
// Quita el aviso de modo demo para que la captura quede limpia
await page.evaluate(() => document.querySelectorAll('[class*="announce"], [class*="banner"], [class*="demo-note"]').forEach((e) => e.remove()));
await page.screenshot({ path: salida });
console.log(page.url());
await browser.close();
