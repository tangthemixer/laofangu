// 把 videos/老饭骨_全集.md 变成网页用的 data/recipes.js。运行：npm run build
const fs = require("node:fs"), path = require("node:path"), { cn, dish, classify, parse, CATS } = require("./dishes.js");

// 去掉“简介未提及”这类整理说明，只留对做菜有用的话
function clean(s) {
  return cn(s).replace(/\[▶[^\]]*\]\([^)]*\)/g, "")
    .replace(/^（简介中带用量的原文分句[^）]*）[:：]?/, "").replace(/^（据步骤整理，用量见步骤）/, "")
    .replace(/（[^（）]*(?:未收录|无字幕|字幕未取得|简介语|未展开|简介原文|照录|并存)[^（）]*）/g, "")
    .replace(/（[^（）]*(?:简介未|字幕未|原文作|简介作|简介未给出|量者照)[^（）]*）/g, "").replace(/^字幕逐字稿[:：]/, "").replace(/简介(仅)?提及[:：]?/g, "")
    .replace(/(简介|标题|字幕|逐字稿)(里)?(称|提示|提到|注明?|说|强调)(要|是)?/g, "")
    .replace(/【(?!校订提示)[^】]*(?:简介原文|存疑|字幕|笔误|照录|未擅)[^】]*】/g, "")
    .split(/(?<=[。；\n])/).filter(x => !/^(其余|另|此外)?[^。；]{0,12}(简介未提及|未提及（|简介未提供|口述要点未收录|未给出）?[。；]?$)|^注：|^简介未(提及|给出)|^其余(口述)?要点/.test(x.trim())).join("")
    .replace(/^[；，。\s]+/, "").replace(/[；\s]+$/, "").trim();
}
const steps = s => clean(s).split(/\n(?=\s*\d+[.、])/).map(x => x.replace(/^\s*\d+[.、]\s*/, "").replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);

function build(md, english = {}) {
  const dishes = new Map(), notes = [];
  for (const v of parse(md)) for (const i of v.items) {
    const x = { name: cn(i.name).replace(/（[^）]*(简介|标题)[^）]*）/g, ""), id: v.id, date: v.date };
    if (!i.noRecipe) x.use = clean(i.recipe); else { const r = clean(i.recipe); if (r.length > 8 && !/未给出|未列|未提供/.test(r)) x.use = r; }
    if (!i.noSteps) x.steps = steps(i.steps);
    const tips = clean(i.tips); if (tips.length > 5) x.tips = tips;
    x.full = i.level === "完整";
    if (/^附/.test(i.name)) { notes.push({ ...x, name: x.name.replace(/^附：/, "").replace(/（[^）]*）$/, ""), full: undefined }); continue; }
    const k = dish(i.name);
    (dishes.get(k) || dishes.set(k, []).get(k)).push(x);
  }
  const list = [...dishes].filter(([k]) => k !== "家宴").map(([name, vs]) => {
    // 资料完整的排前面，同样完整的新视频在前
    vs.sort((a, b) => b.full - a.full || b.date.localeCompare(a.date));
    const { cat, main, has } = classify(name, vs.map(v => v.use || "").join("；"));
    return { name, ...(english[name] ? { en: english[name] } : {}), cat, main, has: has.filter(x => x !== "面粉" && x !== "米饭"), versions: vs.map(({ full, ...v }) => (full ? { ...v, full: 1 } : v)) };
  });
  list.sort((a, b) => CATS.indexOf(a.cat) - CATS.indexOf(b.cat) || !!b.versions[0].full - !!a.versions[0].full || b.versions.length - a.versions.length || b.versions[0].date.localeCompare(a.versions[0].date));
  return { list, notes };
}
module.exports = { build, clean, steps };

if (require.main === module) {
  const root = path.join(__dirname, "..");
  const { list, notes } = build(fs.readFileSync(path.join(root, "videos/老饭骨_全集.md"), "utf8"), JSON.parse(fs.readFileSync(path.join(root, "data/english.json"), "utf8")));
  const rows = a => a.map(x => JSON.stringify(x).replace(/</g, "\\u003c") + ",\n").join("");
  fs.writeFileSync(path.join(root, "data/recipes.js"), `// 自动生成，不要手改。请改 videos/老饭骨_全集.md，再运行 npm run build\nwindow.RECIPES = [\n${rows(list)}];\nwindow.NOTES = [\n${rows(notes)}];\n`);
  console.log(`整理好 ${list.length} 道菜，${list.reduce((n, d) => n + d.versions.length, 0)} 个版本，${notes.length} 条技巧`);
}
