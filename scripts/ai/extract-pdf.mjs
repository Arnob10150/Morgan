/**
 * Extracts the text of the Morgan Design company profile PDF so the assistant
 * can answer from it without a visitor ever opening the file.
 *
 * Usage: node scripts/ai/extract-pdf.mjs [source.pdf] [destination.txt]
 *
 * The PDF stores text in Flate-compressed content streams. We inflate each one
 * and read the operands of the text-showing operators (Tj / TJ). That is enough
 * for a text-based profile document and avoids a heavyweight PDF dependency.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const source = process.argv[2] ?? "assets-live/company-profile.pdf";
const destination = process.argv[3] ?? "content/company-profile.txt";

/** Short words that legitimately stand alone, so they are never glued forward. */
const REAL_WORDS = new Set([
  "a", "an", "the", "and", "or", "of", "to", "in", "on", "at", "by", "for", "is", "are", "as",
  "we", "our", "us", "it", "its", "be", "can", "all", "any", "has", "was", "not", "but", "you",
  "his", "her", "who", "how", "new", "one", "two", "per", "out", "up", "so", "if", "no", "do",
  "from", "with", "that", "this", "top", "own", "end", "use", "may", "set", "gsm", "usd", "acid",
]);

/**
 * Words this document splits across a kerning gap. Rejoining is deliberately
 * whitelist-driven rather than clever, so it can never fuse a genuine phrase.
 */
const DICTIONARY = new Set([
  "quality", "highly", "effective", "dream", "globe", "across", "adherence", "individual",
  "design", "designs", "garment", "garments", "manufacturer", "manufacturing", "export",
  "exporter", "exporting", "buying", "sourcing", "supplier", "suppliers", "certified",
  "certification", "sustainable", "ethical", "cotton", "viscose", "polyester", "spandex",
  "acrylic", "nylon", "fleece", "blended", "fabric", "fabrics", "washed", "pigment",
  "interlock", "circular", "sweater", "woven", "knit", "textile", "textiles", "yarn",
  "mills", "buyer", "buyers", "requirement", "requirements", "capable", "manage", "regular",
  "annual", "turnover", "million", "company", "companies", "business", "trading", "apparel",
  "readymade", "experience", "experienced", "personnel", "customers", "satisfaction",
  "products", "product", "shipment", "timely", "standard", "standards", "ethics", "venture",
  "floor", "house", "road", "email", "content", "contents", "develop", "development",
  "cooperation", "moreover", "resourceful", "confidence", "helped", "become", "market",
  "leader", "journey", "began", "started", "working", "sector", "result", "years", "over",
]);

/** Resolves PDF string escapes (\n, \(, octal char codes, line continuations). */
function unescapePdfString(value) {
  return value
    .replace(/\\\n/g, "")
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "")
    .replace(/\\t/g, " ")
    .replace(/\\[bf]/g, "")
    .replace(/\\([0-7]{1,3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)))
    .replace(/\\([()\\])/g, "$1");
}

/** Pulls readable text out of one decoded content stream. */
function readTextOperators(stream) {
  let text = "";
  // Either `[ (a) -20 (b) ] TJ` (kerned array) or `(a) Tj` (single string).
  const showText = /\[((?:[^\][\\]|\\.)*)\]\s*TJ|\(((?:[^()\\]|\\.)*)\)\s*Tj/g;
  let match;
  while ((match = showText.exec(stream))) {
    if (match[1] !== undefined) {
      const parts = /\(((?:[^()\\]|\\.)*)\)/g;
      let part;
      while ((part = parts.exec(match[1]))) text += unescapePdfString(part[1]);
      text += " ";
    } else if (match[2] !== undefined) {
      text += unescapePdfString(match[2]) + " ";
    }
  }
  return text;
}

/**
 * PDF kerning splits words across a space ("qu ality", "hi ghly"). Regex alone
 * mis-handles this because an earlier match consumes the fragment, so we walk
 * the tokens and fuse a pair only when the joined form is a known word.
 */
function rejoinSplitWords(text) {
  const tokens = text.split(" ");
  const out = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const current = tokens[i];
    const next = tokens[i + 1];

    if (next) {
      // Compare on letters only so trailing punctuation does not block a match.
      const head = current.replace(/[^A-Za-z]/g, "").toLowerCase();
      const tailWord = next.replace(/[^A-Za-z]/g, "").toLowerCase();
      const joined = head + tailWord;

      const worthJoining =
        head.length > 0 &&
        tailWord.length > 0 &&
        !REAL_WORDS.has(head) &&
        !REAL_WORDS.has(tailWord) &&
        DICTIONARY.has(joined);

      if (worthJoining) {
        // Keep any punctuation that trailed the second token (e.g. "fabric,").
        out.push(current + next);
        i += 1;
        continue;
      }
    }
    out.push(current);
  }
  return out.join(" ");
}

/**
 * The letterhead repeats on every page and PDF kerning splits words apart.
 * Both would pollute the embeddings.
 */
function tidy(text) {
  const collapsed = text
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, " ")
    .replace(/(?:ga n |morgan )?design APT\. 5-B[\s\S]*?morgandesignbd\.com/gi, " ")
    // Any surviving letterhead URL runs straight into the next sentence.
    .replace(/https?:\/\/\S*?morgandesignbd\.com/gi, " ")
    .replace(/\s+[x»·•]\s+/g, "; ")
    // Industry abbreviations the kerning also splits.
    .replace(/\bG\s+SM\b/g, "GSM")
    .replace(/\bR\s+IB\b/g, "RIB")
    .replace(/\s{2,}/g, " ")
    .replace(/\b(\d{2}) (\d{2})\b/g, "$1$2")
    .replace(/\s{2,}/g, " ")
    .trim();

  return rejoinSplitWords(collapsed);
}

/** Bank and account details must never reach a public browser-side index. */
function redactSensitive(text) {
  return text.replace(/BANK DETAILS:[\s\S]*$/i, "").trim();
}

function extract(buffer) {
  const latin = buffer.toString("latin1");
  const pages = [];
  const streamStart = /stream\r?\n/g;
  let match;

  while ((match = streamStart.exec(latin))) {
    const start = match.index + match[0].length;
    const end = latin.indexOf("endstream", start);
    if (end < 0) continue;

    let decoded;
    try {
      decoded = zlib.inflateSync(buffer.subarray(start, end)).toString("latin1");
    } catch {
      continue; // Image and font streams are not text; skip them.
    }
    if (!/T[Jj]/.test(decoded)) continue;

    const raw = readTextOperators(decoded).replace(/[ \t]+/g, " ").trim();
    const text = tidy(redactSensitive(raw));
    if (text.length > 40) pages.push(text);
  }
  return pages;
}

const pages = extract(fs.readFileSync(source));

if (pages.length === 0) {
  console.error(`No extractable text in ${source}. It is likely a scanned, image-only PDF.`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, pages.join("\n\n"), "utf8");

const characters = pages.reduce((total, page) => total + page.length, 0);
console.log(`Extracted ${pages.length} page(s), ${characters} characters -> ${destination}`);
