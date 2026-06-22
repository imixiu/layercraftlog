const { execSync } = require("child_process");
const https = require("https");
const fs = require("fs");

const authHex = execSync("xxd -p /root/.hermes/auth.json", { encoding: "utf8" }).replace(/\n/g, "");
const authData = JSON.parse(Buffer.from(authHex, "hex").toString("utf8"));
const dsKeys = Object.values(authData.credential_pool?.alibaba || {}).map(v => v.access_token).filter(Boolean);

const CATEGORIES = [
  { key: "fdm-printing", label: "FDM Printing", desc: "fused deposition modeling, bed leveling, nozzle temps, print speed, layer adhesion, warping fixes, supports, bed adhesion" },
  { key: "resin-printing", label: "Resin Printing", desc: "SLA, MSLA, DLP, resin types, exposure settings, post-processing, supports, build plate adhesion, washing and curing" },
  { key: "filaments", label: "Filaments & Materials", desc: "PLA, PETG, ABS, TPU, Nylon, ASA, PC, wood-fill, carbon fiber, drying, storage, temperature ranges, print properties" },
  { key: "slicer-software", label: "Slicer & Software", desc: "Cura, PrusaSlicer, Bambu Studio, OrcaSlicer, slicing profiles, support generation, infill patterns, speed settings, firmware" },
  { key: "3d-modeling", label: "3D Modeling & Design", desc: "Fusion 360, Blender, TinkerCAD, FreeCAD, OnShape, design for print, tolerances, wall thickness, overhangs, STL repair" },
  { key: "printer-reviews", label: "Printer Reviews", desc: "Bambu Lab, Creality, Prusa, Elegoo, Anycubic, Sovol, budget printers, enclosed printers, large format, multi-material" },
];

const TARGET_PER_CAT = 84;
const BATCH_SIZE = 25;
const OUTPUT_FILE = "/root/vercel-projects/layercraftlog/article_ideas.json";

let allIdeas = [];
if (fs.existsSync(OUTPUT_FILE)) {
  allIdeas = JSON.parse(fs.readFileSync(OUTPUT_FILE, "utf8"));
  console.log(`Resuming: ${allIdeas.length} existing outlines`);
}

function callLLM(prompt, keyIdx) {
  const key = dsKeys[keyIdx % dsKeys.length];
  return new Promise((resolve) => {
    const body = JSON.stringify({
      model: "qwen-plus",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 8000,
      temperature: 0.9,
    });
    const req = https.request({
      hostname: "dashscope.aliyuncs.com",
      path: "/compatible-mode/v1/chat/completions",
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
      timeout: 180000,
    }, res => {
      let d = ""; res.on("data", c => d += c);
      res.on("end", () => {
        try {
          const parsed = JSON.parse(d);
          const content = parsed.choices?.[0]?.message?.content || "";
          resolve(content);
        } catch { resolve(""); }
      });
    });
    req.on("error", () => resolve(""));
    req.on("timeout", () => { req.destroy(); resolve(""); });
    req.write(body); req.end();
  });
}

function buildPrompt(cat, batchNum) {
  return `Generate exactly ${BATCH_SIZE} unique blog article ideas for a 3D printing site, category: "${cat.label}" (topics: ${cat.desc}).

Batch ${batchNum}: generate different ideas from previous batches. Each idea must be unique, specific, and actionable.

Return ONLY a valid JSON array with exactly ${BATCH_SIZE} objects. No explanation text, no markdown fencing. Each object:
{"title":"Full Article Title (50-70 chars)","slug":"url-friendly-slug","prompt":"2-sentence writing direction for the article","type":"${cat.key}"}

Important:
- Slugs must be unique, lowercase, hyphenated, 3-6 words
- Titles should be specific and practical (not generic clickbait)
- Mix: how-to guides (40%), troubleshooting (25%), comparisons (20%), deep dives (15%)
- Avoid overlapping with common beginner content
- Each prompt should specify a unique angle or approach`;
}

async function genBatch(cat, batchNum, keyIdx) {
  const prompt = buildPrompt(cat, batchNum);
  const raw = await callLLM(prompt, keyIdx);
  try {
    let cleaned = raw.trim();
    if (cleaned.startsWith("```")) cleaned = cleaned.replace(/^```json?\n?/, "").replace(/\n?```$/, "");
    const ideas = JSON.parse(cleaned);
    if (Array.isArray(ideas)) return ideas.filter(i => i.title && i.slug && i.type);
  } catch (e) {
    console.log(`  Parse error batch ${batchNum} for ${cat.key}: ${e.message?.slice(0, 60)}`);
  }
  return [];
}

async function main() {
  const existingSlugs = new Set(allIdeas.map(i => i.slug));
  let keyIdx = 0;

  for (const cat of CATEGORIES) {
    const existing = allIdeas.filter(i => i.type === cat.key).length;
    const needed = TARGET_PER_CAT - existing;
    if (needed <= 0) { console.log(`[${cat.key}] already has ${existing} — skip`); continue; }

    const batches = Math.ceil(needed / BATCH_SIZE);
    console.log(`[${cat.key}] need ${needed} more (${batches} batches)`);

    for (let b = 0; b < batches; b += 2) {
      const group = [];
      for (let g = 0; g < 2 && (b + g) < batches; g++) {
        group.push(genBatch(cat, b + g + 1 + Math.floor(existing / BATCH_SIZE), keyIdx++));
      }
      const results = await Promise.all(group);
      for (const ideas of results) {
        for (const idea of ideas) {
          if (!existingSlugs.has(idea.slug)) {
            allIdeas.push(idea);
            existingSlugs.add(idea.slug);
          }
        }
      }
      console.log(`  ${cat.key} progress: ${allIdeas.filter(i => i.type === cat.key).length}/${TARGET_PER_CAT}`);
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allIdeas, null, 2));
  console.log(`\nTotal outlines: ${allIdeas.length}`);
  const byCat = {};
  allIdeas.forEach(i => { byCat[i.type] = (byCat[i.type] || 0) + 1; });
  console.log("Per category:", JSON.stringify(byCat));
}

main().catch(console.error);
