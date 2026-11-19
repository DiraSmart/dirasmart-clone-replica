const puppeteer = require("puppeteer");
const path = require("path");

(async () => {
  const htmlPath = "file:///" + path.resolve(__dirname, "folleto-comercial.html").replace(/\\/g, "/");
  const outPath = path.resolve(__dirname, "folleto-comercial.pdf");

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();

  await page.goto(htmlPath, { waitUntil: "networkidle0", timeout: 60000 });

  // Wait for fonts + Tailwind to settle
  await new Promise((r) => setTimeout(r, 2000));

  await page.pdf({
    path: outPath,
    format: "Letter",
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
    preferCSSPageSize: true,
  });

  await browser.close();

  const stats = require("fs").statSync(outPath);
  console.log("PDF generated:", outPath);
  console.log("Size:", (stats.size / 1024 / 1024).toFixed(2) + " MB");
})().catch((err) => {
  console.error("PDF generation failed:", err);
  process.exit(1);
});
