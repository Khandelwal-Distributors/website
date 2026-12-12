// Reads a resume in the applicant's browser and pulls out the useful fields, so the form can be
// pre-filled and the recruiter sees a summary without opening the file.
//   PDF  → text layer via pdf.js; scanned PDFs (no text layer) → OCR of the first pages
//   DOCX → text via mammoth
//   JPG / PNG / WebP → OCR via tesseract.js
// Every library is loaded on demand, only when a resume is attached.

export interface ParsedResume {
  /** How the text was read. */
  method: "pdf-text" | "pdf-ocr" | "docx" | "image-ocr" | "unsupported";
  name?: string;
  email?: string;
  /** Indian mobile numbers found, normalised to +91XXXXXXXXXX. */
  phones: string[];
  experienceYears?: number;
  education: string[];
  skills: string[];
  city?: string;
  /** First part of the text, for the recruiter. */
  excerpt: string;
  chars: number;
}

export type ParseProgress = (stage: string, fraction?: number) => void;

const MAX_PAGES = 4;
const OCR_PAGES = 2;

async function pdfText(buf: ArrayBuffer, onProgress: ParseProgress): Promise<{ text: string; ocr: boolean }> {
  const pdfjs = await import("pdfjs-dist");
  const workerSrc = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
  const pages = Math.min(doc.numPages, MAX_PAGES);
  let text = "";
  for (let i = 1; i <= pages; i++) {
    onProgress("Reading PDF", i / pages);
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    let lastY: number | null = null;
    for (const item of content.items as { str: string; transform: number[]; hasEOL?: boolean }[]) {
      const y = item.transform?.[5];
      if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 2) text += "\n";
      text += item.str + (item.hasEOL ? "\n" : " ");
      lastY = y ?? lastY;
    }
    text += "\n";
  }
  if (text.replace(/\s/g, "").length >= 80) return { text, ocr: false };

  // Scanned PDF: render the first pages and OCR them.
  const images: HTMLCanvasElement[] = [];
  for (let i = 1; i <= Math.min(doc.numPages, OCR_PAGES); i++) {
    const page = await doc.getPage(i);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
    images.push(canvas);
  }
  return { text: await ocr(images, onProgress), ocr: true };
}

async function ocr(images: (HTMLCanvasElement | File)[], onProgress: ParseProgress): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  onProgress("Scanning (OCR)", 0);
  let current = 0;
  const worker = await createWorker("eng", 1, {
    logger: (m) => {
      if (m.status === "recognizing text") onProgress("Scanning (OCR)", (current + m.progress) / images.length);
    },
  });
  try {
    let text = "";
    for (const img of images) {
      const { data } = await worker.recognize(img);
      text += data.text + "\n";
      current++;
    }
    return text;
  } finally {
    await worker.terminate();
  }
}

async function docxText(buf: ArrayBuffer): Promise<string> {
  const mammoth = (await import("mammoth/mammoth.browser.js")).default;
  const { value } = await mammoth.extractRawText({ arrayBuffer: buf });
  return value;
}

/* ── Field extraction ─────────────────────────────────────────────────────── */
const SKILLS = [
  "VRV", "VRF", "Chiller", "AHU", "FCU", "Ductable", "Cassette", "Split AC", "Window AC", "Inverter", "HVAC", "Refrigeration",
  "Brazing", "Vacuum", "Gas charging", "R32", "R410A", "Heat load", "HAP", "E20", "AutoCAD", "Revit", "BOQ", "Estimation",
  "Ducting", "Chilled water", "Cooling tower", "Commissioning", "Installation", "Maintenance", "AMC", "Electrical", "Wiring",
  "PLC", "BMS", "Plumbing", "Fire fighting", "MEP", "Site supervision", "Project management", "Daikin", "Blue Star", "Voltas",
  "Carrier", "Tally", "Busy", "MS Excel", "Excel", "MS Word", "Data entry", "GST", "Typing", "CRM", "Telecalling", "Tele sales",
  "Sales", "B2B", "Retail", "Marketing", "Digital marketing", "Social media", "Negotiation", "Customer service", "Lead generation",
];
const EDUCATION: [RegExp, string][] = [
  [/\bM\.?\s?B\.?\s?A\b/i, "MBA"],
  [/\bM\.?\s?Tech\b|\bM\.?E\.?\b(?=\s*(?:in|\(|mech|elec))/i, "M.Tech / M.E."],
  [/\bB\.?\s?Tech\b|\bB\.?\s?E\.?\b(?=\s*(?:in|\(|mech|elec|civil))|bachelor of (?:engineering|technology)/i, "B.Tech / B.E."],
  [/\bdiploma\b/i, "Diploma"],
  [/\bI\.?\s?T\.?\s?I\.?\b/i, "ITI"],
  [/\bB\.?\s?Com\b/i, "B.Com"],
  [/\bB\.?\s?Sc\b/i, "B.Sc"],
  [/\bB\.?\s?A\.?\b(?=\s|$)|bachelor of arts/i, "B.A."],
  [/\bBCA\b/i, "BCA"],
  [/\bMCA\b/i, "MCA"],
  [/\b(?:12th|intermediate|higher secondary|HSC)\b/i, "12th"],
  [/\b(?:10th|high school|matriculation|SSC)\b/i, "10th"],
  [/\b(?:DCA|CCC|O[- ]?Level|ADCA)\b/i, "Computer course"],
];
const CITIES = [
  "Bareilly", "Shahjahanpur", "Moradabad", "Rampur", "Badaun", "Budaun", "Pilibhit", "Lucknow", "Delhi", "Noida", "Ghaziabad",
  "Rudrapur", "Haldwani", "Kashipur", "Sitapur", "Lakhimpur", "Hardoi", "Agra", "Aligarh", "Meerut", "Kanpur", "Dehradun",
];

export function normaliseIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? `+91${ten}` : null;
}

function guessName(lines: string[], email?: string): string | undefined {
  const skip = /resume|curriculum|vitae|\bcv\b|profile|objective|address|email|e-mail|phone|mobile|contact|@|\d{4}/i;
  for (const line of lines.slice(0, 8)) {
    const l = line.replace(/^(name\s*[:-]\s*)/i, "").trim();
    if (skip.test(l)) continue;
    const words = l.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Za-z][A-Za-z.'-]*$/.test(w))) {
      return words.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    }
  }
  if (email) {
    const local = email.split("@")[0].replace(/[\d_]+/g, " ").replace(/[.-]/g, " ").trim();
    if (/^[a-z]+ [a-z]+$/i.test(local)) return local.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return undefined;
}

function guessExperience(text: string): number | undefined {
  const m = [...text.matchAll(/(\d{1,2}(?:\.\d)?)\s*\+?\s*(?:years?|yrs?)(?:\s+of)?\s+(?:\w+\s+){0,3}?experience/gi)];
  const alt = [...text.matchAll(/experience\s*(?:of|:|-)?\s*(\d{1,2}(?:\.\d)?)\s*\+?\s*(?:years?|yrs?)/gi)];
  const values = [...m, ...alt].map((x) => parseFloat(x[1])).filter((n) => n > 0 && n < 45);
  return values.length ? Math.max(...values) : undefined;
}

export function extractFields(text: string, method: ParsedResume["method"]): ParsedResume {
  const clean = text.replace(/\u00a0/g, " ").replace(/[ \t]+/g, " ");
  const lines = clean.split(/\n/).map((l) => l.trim()).filter(Boolean);
  const email = clean.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0];
  const phones = [...new Set((clean.match(/(?:\+?91[\s-]?)?0?[6-9](?:[\s-]?\d){9}/g) ?? []).map(normaliseIndianMobile).filter(Boolean) as string[])];
  const lower = clean.toLowerCase();
  const skills = SKILLS.filter((s) => new RegExp(`(^|[^a-z])${s.toLowerCase().replace(/[.+]/g, "\\$&")}([^a-z]|$)`).test(lower));
  const education = EDUCATION.filter(([re]) => re.test(clean)).map(([, label]) => label);
  const city = CITIES.find((c) => new RegExp(`\\b${c}\\b`, "i").test(clean));
  return {
    method,
    name: guessName(lines, email),
    email,
    phones,
    experienceYears: guessExperience(clean),
    education: [...new Set(education)],
    skills: [...new Set(skills.map((s) => (s === "Excel" ? "MS Excel" : s)))],
    city,
    excerpt: lines.join("\n").slice(0, 4000),
    chars: clean.length,
  };
}

export async function parseResume(file: File, onProgress: ParseProgress = () => {}): Promise<ParsedResume> {
  const type = file.type || "";
  const name = file.name.toLowerCase();
  if (type === "application/pdf" || name.endsWith(".pdf")) {
    const { text, ocr: usedOcr } = await pdfText(await file.arrayBuffer(), onProgress);
    return extractFields(text, usedOcr ? "pdf-ocr" : "pdf-text");
  }
  if (name.endsWith(".docx") || type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    onProgress("Reading document");
    return extractFields(await docxText(await file.arrayBuffer()), "docx");
  }
  if (/^image\/(jpeg|png|webp)$/.test(type)) {
    return extractFields(await ocr([file], onProgress), "image-ocr");
  }
  return { method: "unsupported", phones: [], education: [], skills: [], excerpt: "", chars: 0 };
}
