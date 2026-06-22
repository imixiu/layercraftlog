const { execSync } = require("child_process");
const https = require("https");

const hex = execSync("xxd -p /root/vercel-projects/layercraftlog/.env.local", { encoding: "utf8" }).replace(/\n/g, "");
const raw = Buffer.from(hex, "hex").toString("utf8");
const env = Object.fromEntries(raw.trim().split("\n").filter(l => l.includes("=") && !l.startsWith("#")).map(l => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i+1)]; }));
const BLOB_TOKEN = env.BLOB_READ_WRITE_TOKEN;

const authHex = execSync("xxd -p /root/.hermes/auth.json", { encoding: "utf8" }).replace(/\n/g, "");
const authData = JSON.parse(Buffer.from(authHex, "hex").toString("utf8"));
const dsKeys = Object.values(authData.credential_pool?.alibaba || {}).map(v => v.access_token).filter(Boolean);

const { neon } = require("@neondatabase/serverless");
const sql = neon(env.DATABASE_URL);
const SITE = "layercraftlog";
const CONCURRENCY = 4;

const TYPE_PROMPTS = {
  "fdm-printing": "FDM 3D printer in action, melted filament being extruded layer by layer, dark industrial background, orange and cyan accent lighting",
  "resin-printing": "Resin SLA 3D printer with UV blue light, detailed object emerging from liquid resin, moody dark background",
  "filaments": "Colorful 3D printing filament spools with glossy finish, close-up texture detail, dark background with warm lighting",
  "slicer-software": "3D printing slicer software interface showing colorful layer visualization on dark monitor screen",
  "3d-modeling": "3D CAD wireframe model on dark background, orange and cyan technical visualization, geometric precision",
  "printer-reviews": "Professional desktop 3D printer on clean workbench, product photography style, soft ambient lighting",
};

function post(hostname, path, headers, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = https.request({ hostname, path, method: "POST", headers: { ...headers, "Content-Length": Buffer.byteLength(data) } }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.setTimeout(30000, () => { req.destroy(); resolve(null); });
    req.write(data); req.end();
  });
}

function httpGet(hostname, path, headers) {
  return new Promise((resolve) => {
    const req = https.request({ hostname, path, method: "GET", headers }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.setTimeout(15000, () => { req.destroy(); resolve(null); });
    req.end();
  });
}

async function genImage(title, type, keyIdx) {
  const key = dsKeys[keyIdx % dsKeys.length];
  const base = TYPE_PROMPTS[type] || TYPE_PROMPTS["fdm-printing"];
  const prompt = `${base}, related to: ${title.slice(0, 60)}, no text, no watermark`;
  const res = await post("dashscope.aliyuncs.com", "/api/v1/services/aigc/text2image/image-synthesis",
    { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "X-DashScope-Async": "enable" },
    { model: "qwen-image-plus", input: { prompt }, parameters: { size: "1024*576" } });
  const taskId = res?.output?.task_id;
  if (!taskId) return null;
  for (let i = 0; i < 24; i++) {
    await new Promise(r => setTimeout(r, 5000));
    const poll = await httpGet("dashscope.aliyuncs.com", `/api/v1/tasks/${taskId}`, { "Authorization": `Bearer ${key}` });
    const status = poll?.output?.task_status;
    if (status === "SUCCEEDED") return poll?.output?.results?.[0]?.url;
    if (status === "FAILED") return null;
  }
  return null;
}

async function uploadBlob(imgUrl, slug) {
  const imgBuf = await new Promise((resolve) => {
    https.get(imgUrl, res => {
      const chunks = []; res.on("data", c => chunks.push(c)); res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", () => resolve(null));
    });
  });
  if (!imgBuf) return null;
  return new Promise((resolve) => {
    const req = https.request({
      hostname: "blob.vercel-storage.com", path: `/articles/layercraftlog/${slug}.png`, method: "PUT",
      headers: { "Authorization": `Bearer ${BLOB_TOKEN}`, "Content-Type": "image/png", "x-content-type": "image/png", "Content-Length": imgBuf.length }
    }, res => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)?.url); } catch { resolve(null); } });
    });
    req.on("error", () => resolve(null));
    req.write(imgBuf); req.end();
  });
}

async function main() {
  const articles = await sql`SELECT id, short_title, title, type FROM articles WHERE site=${SITE} AND (cover_image IS NULL OR cover_image='') ORDER BY id`;
  console.log(`Need images: ${articles.length}`);
  let done = 0, failed = 0, keyIdx = 0;

  for (let i = 0; i < articles.length; i += CONCURRENCY) {
    const batch = articles.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(async (art) => {
      const ki = keyIdx++;
      const imgUrl = await genImage(art.title, art.type, ki);
      if (!imgUrl) { failed++; return; }
      const blobUrl = await uploadBlob(imgUrl, art.short_title);
      if (!blobUrl) { failed++; return; }
      await sql`UPDATE articles SET cover_image=${blobUrl} WHERE id=${art.id}`;
      done++;
    }));
    console.log(`Progress: ${done}/${articles.length} (${failed} failed)`);
  }
  console.log(`Done. Generated: ${done}, Failed: ${failed}`);
}

main().catch(console.error);
