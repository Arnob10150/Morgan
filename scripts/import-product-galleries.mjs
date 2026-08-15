import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const origin = "https://morgandesignbd.com";
const browserHeaders = {
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/139.0 Safari/537.36",
  accept: "text/html,application/xhtml+xml,image/avif,image/webp,image/apng,*/*;q=0.8",
  "accept-language": "en-US,en;q=0.9",
};

const collections = [
  { slug: "knit", sourceFolder: "knit", expected: 40 },
  { slug: "woven", sourceFolder: "woven", expected: 40 },
  { slug: "sweater", sourceFolder: "sweater", expected: 20 },
  {
    slug: "home-textile",
    sourceFolder: "textile",
    expected: 33,
    exclude: new Set(["feature_image.webp", "Towel.jpg", "Textile-2.jpg"]),
  },
];

async function fetchOk(url) {
  const response = await fetch(url, { headers: browserHeaders });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
}

function extractGalleryUrls(html, collection) {
  const attributePattern = /(?:src|href|data-src)=["']([^"']+)["']/gi;
  const folder = `/public/images/products/${collection.sourceFolder}/`;
  const urls = [];
  const seen = new Set();

  for (const match of html.matchAll(attributePattern)) {
    const value = match[1];
    if (!value.includes(folder)) continue;

    const url = new URL(value, origin);
    const filename = decodeURIComponent(url.pathname.split("/").at(-1) ?? "");
    if (collection.exclude?.has(filename) || seen.has(url.href)) continue;

    seen.add(url.href);
    urls.push(url.href);
  }

  return urls;
}

async function importCollection(collection) {
  const pageUrl = `${origin}/products/${collection.slug}`;
  const html = await (await fetchOk(pageUrl)).text();
  const urls = extractGalleryUrls(html, collection);

  if (urls.length !== collection.expected) {
    throw new Error(
      `${collection.slug}: expected ${collection.expected} gallery images, found ${urls.length}`,
    );
  }

  const outputDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    "live",
    "products",
    "gallery",
    collection.slug,
  );
  await mkdir(outputDirectory, { recursive: true });

  let nextIndex = 0;
  const workerCount = Math.min(6, urls.length);
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIndex < urls.length) {
        const index = nextIndex++;
        const source = Buffer.from(await (await fetchOk(urls[index])).arrayBuffer());
        const optimized = await sharp(source)
          .rotate()
          .resize(720, 900, {
            fit: "contain",
            background: { r: 244, g: 243, b: 239 },
            withoutEnlargement: false,
          })
          .webp({ quality: 78, effort: 5, smartSubsample: true })
          .toBuffer();

        const filename = `product-${String(index + 1).padStart(2, "0")}.webp`;
        await writeFile(path.join(outputDirectory, filename), optimized);
        console.log(`${collection.slug} ${index + 1}/${urls.length}: ${filename}`);
      }
    }),
  );
}

for (const collection of collections) {
  await importCollection(collection);
}

console.log("Imported 133 optimized Morgan Design product images.");
