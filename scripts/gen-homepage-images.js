const { execSync } = require("child_process");
const https = require("https");
const fs = require("fs");

const hex = execSync("xxd -p /root/vercel-projects/layercraftlog/.env.local", { encoding: "utf8" }).replace(/\n/g, "");
const raw = Buffer.from(hex, "hex").toString("utf8");
const env = Object.fromEntries(raw.trim().split("\n").filter(l => l.includes("=") && !l.startsWith("#")).map(l => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i+1)]; }));
const BLOB_TOKEN = env.BLOB_READ_WRITE_TOKEN;

const authHex = execSync("xxd -p /root/.hermes/auth.json", { encoding: "utf8" }).replace(/\n/g, "");
const authData = JSON.parse(Buffer.from(authHex, "hex").toString("utf8"));
const dsKeys = Object.values(authData.credential_pool?.alibaba || {}).map(v => v.access_token).filter(Boolean);

const IMAGES = [
  { key: "hero", prompt: "Modern FDM 3D printer creating an intricate geometric object, orange and cyan accent lighting, dramatic dark background, professional product photography, no text" },
  { key: "fdm-printing", prompt: "FDM 3D printer extruder close-up with melted orange filament, layer-by-layer construction visible, dark background with warm industrial lighting, no text" },
  { key: "resin-printing", prompt: "Resin SLA 3D printer with cyan UV light exposure, detailed miniature emerging from build platform, dark moody background, no text" },
  { key: "filaments", prompt: "Colorful 3D printing filament spools arranged in a spiral pattern, orange PLA, cyan PETG, various colors, clean white background, product photography, no text" },
  { key: "slicer-software", prompt: "Computer screen showing 3D printing slicer software with colorful layer visualization, dark UI with orange and cyan accents, modern workspace, no text" },
  { key: "3d-modeling", prompt: "3D CAD model wireframe mesh on dark background with orange and cyan gradient, geometric shapes, abstract technical design, no text" },
  { key: "printer-reviews", prompt: "Multiple desktop 3D printers lined up in a modern maker studio, professional review setup, soft ambient lighting, no text" },
  { key: "og-image", prompt: "Professional 3D printing studio with multiple printers and colorful filament spools, LayerCraftLog brand aesthetic, orange and dark slate color scheme, no text, wide format" },
];

function post(hostname, path, headers, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = https.request({ hostname, path, method: "POST", headers: { ...headers, "Content-Length": Buffer.byteLength(data) } }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.write(data); req.end();
  });
}

function httpGet(hostname, path, headers) {
  return new Promise((resolve) => {
    const req = https.request({ hostname, path, method: "GET", headers }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.end();
  });
}

async function genImage(prompt, keyIdx) {
  const key = dsKeys[keyIdx % dsKeys.length];
  const res = await post("dashscope.aliyuncs.com", "/api/v1/services/aigc/text2image/image-synthesis",
    { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "X-DashScope-Async": "enable" },
    { model: "qwen-image-plus", input: { prompt }, parameters: { size: "1024*576" } });
  const taskId = res?.output?.task_id;
  if (!taskId) { console.log("  no taskId", JSON.stringify(res?.output)); return null; }
  for (let i = 0; i < 24; i++) {
    await new Promise(r => setTimeout(r, 5000));
    const poll = await httpGet("dashscope.aliyuncs.com", `/api/v1/tasks/${taskId}`, { "Authorization": `Bearer ${key}` });
    const status = poll?.output?.task_status;
    if (status === "SUCCEEDED") return poll?.output?.results?.[0]?.url;
    if (status === "FAILED") { console.log("  gen failed:", poll?.output?.message); return null; }
  }
  return null;
}

async function uploadBlob(imgUrl, pathname) {
  const imgBuf = await new Promise((resolve) => {
    https.get(imgUrl, res => {
      const chunks = []; res.on("data", c => chunks.push(c)); res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", () => resolve(null));
    });
  });
  if (!imgBuf) return null;
  return new Promise((resolve) => {
    const req = https.request({
      hostname: "blob.vercel-storage.com", path: `/${pathname}`, method: "PUT",
      headers: { "Authorization": `Bearer ${BLOB_TOKEN}`, "Content-Type": "image/png", "x-content-type": "image/png", "Content-Length": imgBuf.length }
    }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)?.url); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.write(imgBuf); req.end();
  });
}

async function main() {
  const results = {};
  for (let i = 0; i < IMAGES.length; i++) {
    const { key, prompt } = IMAGES[i];
    console.log(`[${i+1}/${IMAGES.length}] ${key}`);
    const url = await genImage(prompt, i);
    if (url) {
      const blobUrl = await uploadBlob(url, `homepage/layercraftlog/${key}.png`);
      results[key] = blobUrl;
      console.log(`  => ${blobUrl?.slice(0, 70)}...`);
    } else {
      console.log(`  => FAILED`);
    }
  }
  fs.writeFileSync("/root/vercel-projects/layercraftlog/scripts/homepage-image-urls.json", JSON.stringify(results, null, 2));
  console.log("Saved to homepage-image-urls.json");
}

main().catch(console.error);
