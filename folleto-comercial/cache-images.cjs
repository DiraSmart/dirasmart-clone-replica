// Downloads all external images referenced in folleto-comercial.html,
// optimizes them with sharp, and rewrites the HTML to use local paths.
const fs = require("fs");
const path = require("path");
const https = require("https");
const sharp = require("sharp");
const crypto = require("crypto");

const HTML = path.resolve(__dirname, "folleto-comercial.html");
const CACHE_DIR = path.resolve(__dirname, "assets/cached");
if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });

let html = fs.readFileSync(HTML, "utf8");

// Match all external image URLs in src="..."
const urlRegex = /src=(["'])(https?:\/\/[^"']+)\1/g;
const urls = new Set();
let m;
while ((m = urlRegex.exec(html))) {
  urls.add(m[2]);
}

// Also pick onerror fallback URL
const fallbackRegex = /this\.src='(https?:\/\/[^']+)'/g;
while ((m = fallbackRegex.exec(html))) {
  urls.add(m[1]);
}

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0 DiraSmart-Brochure-Cache" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetch(res.headers.location).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`${url} → ${res.statusCode}`));
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", reject);
    }).on("error", reject);
  });
}

(async () => {
  const mapping = new Map();

  for (const url of urls) {
    if (url.includes("cdn.tailwindcss.com")) continue;
    const hash = crypto.createHash("md5").update(url).digest("hex").slice(0, 10);
    const ext = (url.split(".").pop().split("?")[0] || "jpg").toLowerCase();
    const safeExt = ["jpg", "jpeg", "png", "webp"].includes(ext) ? ext : "jpg";
    const localName = `${hash}.jpg`;
    const localPath = path.join(CACHE_DIR, localName);

    if (fs.existsSync(localPath)) {
      mapping.set(url, `assets/cached/${localName}`);
      continue;
    }

    try {
      console.log("Fetching:", url);
      const buf = await fetch(url);
      const before = buf.length;
      // Convert everything to JPEG with sane size
      await sharp(buf, { failOn: "none" })
        .rotate()
        .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 76, progressive: true, mozjpeg: true })
        .toFile(localPath);
      const after = fs.statSync(localPath).size;
      console.log(`  ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB | ${localName}`);
      mapping.set(url, `assets/cached/${localName}`);
    } catch (err) {
      console.error("  FAILED:", err.message);
    }
  }

  // Rewrite HTML
  let out = html;
  for (const [url, local] of mapping) {
    out = out.split(url).join(local);
  }
  fs.writeFileSync(HTML, out, "utf8");
  console.log(`\nUpdated HTML with ${mapping.size} local images.`);
})();
