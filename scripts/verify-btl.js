#!/usr/bin/env node
// Kiểm tra repo có đủ 4 hạng mục Bài tập lớn và không lộ key bí mật.
// Chạy: node scripts/verify-btl.js
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const must = [
  "README.md",
  "CLAUDE.md",
  "SKILL.md",
  "docs/AI_PROMPT_ENGINEERING.md",
  "docs/prompts-xay-web/00_README.md",
  "docs/AI_PROMPT_WORKFLOW_N8N.md",
  "docs/AI_SKILLS_BTL.md",
  "docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_HOANHAMINH.md",
  "docs/bao-cao-he-sinh-thai/bao-cao-looker-studio-hoanhaminh.pdf",
  "docs/bao-cao-he-sinh-thai/data/ecosystem_kpis_summary.json",
];

let errors = 0;
const ok = (m) => console.log("  ✔ " + m);
const bad = (m) => { console.log("  ✘ " + m); errors++; };

console.log("1. File bắt buộc");
for (const f of must) (fs.existsSync(path.join(root, f)) ? ok : bad)(f);

console.log("2. Prompt xây web");
const prompts = fs.readdirSync(path.join(root, "docs/prompts-xay-web")).filter((f) => /^0[1-9]_.*\.md$/.test(f));
(prompts.length >= 6 ? ok : bad)(`${prompts.length} file prompt giai đoạn`);

console.log("3. AI Skills");
const skillDir = path.join(root, ".claude/skills");
const skills = fs.readdirSync(skillDir).filter((d) => fs.existsSync(path.join(skillDir, d, "SKILL.md")));
(skills.length >= 16 ? ok : bad)(`${skills.length} skill có SKILL.md`);

console.log("4. n8n workflows");
const wfDir = path.join(root, "n8n-workflows");
const wfs = fs.readdirSync(wfDir).filter((f) => f.endsWith(".json"));
for (const f of wfs) {
  try { JSON.parse(fs.readFileSync(path.join(wfDir, f), "utf8")); ok(f); }
  catch (e) { bad(`${f}: JSON lỗi (${e.message})`); }
}

console.log("5. Dò key bí mật");
const secretPatterns = [
  [/eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]*c2VydmljZV9yb2xl/, "Supabase service_role JWT"],
  [/sb_secret_[A-Za-z0-9_-]{10,}/, "Supabase secret key"],
  [/AIza[0-9A-Za-z_-]{30,}/, "Google API key"],
  [/AQ\.[A-Za-z0-9_-]{30,}/, "Gemini key"],
  [/EAA[A-Za-z0-9]{40,}/, "Facebook token"],
  [/apify_api_[A-Za-z0-9]{20,}/, "Apify token"],
];
const skip = new Set([".git", "node_modules", ".claude/worktrees"]);
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = path.relative(root, full).replace(/\\/g, "/");
    if ([...skip].some((s) => rel === s || rel.startsWith(s + "/"))) continue;
    const st = fs.statSync(full);
    if (st.isDirectory()) { walk(full); continue; }
    if (!/\.(js|json|md|html|sql|txt|csv)$/.test(name) || st.size > 5e6) continue;
    // Bỏ ảnh nhúng base64 (data:image/...) để không báo nhầm.
    const text = fs.readFileSync(full, "utf8").replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi, "");
    for (const [re, label] of secretPatterns) if (re.test(text)) bad(`${rel}: có thể lộ ${label}`);
  }
}
const before = errors;
walk(root);
if (errors === before) ok("không thấy key bí mật");

console.log(errors ? `\n❌ ${errors} lỗi` : "\n✅ Đủ 4 hạng mục, không lộ key");
process.exit(errors ? 1 : 0);
