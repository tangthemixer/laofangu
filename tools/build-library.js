// 把 videos/ 里的视频资料（简介、字幕）整理成网页能搜索的 data/library.js
// 运行：npm install（只需一次），然后 npm run build
const fs = require("node:fs"), path = require("node:path");
const ID = /(?:v=|youtu\.be\/|shorts\/|live\/)([\w-]{11})/;
const secs = t => t.split(":").reduce((a, b) => a * 60 + parseFloat(b.replace(",", ".")), 0);

// 字幕合并成大约 200 字一段，每段记住开始的秒数
function chunk(cues, size = 200) {
  const out = []; let last = [];
  for (const [t, raw] of cues) {
    // 自动字幕会滚动显示，每条都重复上一行，只留新出现的行
    const rows = raw.split("\n").map(x => x.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim()).filter(Boolean);
    const text = rows.filter(x => !last.includes(x)).join(" ");
    if (rows.length) last = rows;
    if (!text) continue;
    const c = out[out.length - 1];
    if (c && c[1].length + text.length <= size) c[1] += " " + text; else out.push([Math.floor(t), text]);
  }
  return out;
}

// .srt / .vtt 字幕文件，文件名形如：标题 [视频编号].srt
function parseSubs(name, body) {
  const m = name.match(/^(.*?)\s*\[([\w-]{11})\]/);
  if (!m) throw new Error(`${name}：文件名里要有 [视频编号]`);
  const cues = body.replace(/\r/g, "").split(/\n\n+/).flatMap(b => {
    const l = b.split("\n"), i = l.findIndex(x => x.includes("-->"));
    return i < 0 ? [] : [[secs(l[i].split("-->")[0].trim()), l.slice(i + 1).join("\n")]];
  });
  return [{ id: m[2], title: m[1].trim(), parts: chunk(cues) }];
}

// .txt 文件，一个文件可以放很多个视频，格式见 videos/README.md
function parseText(name, body) {
  const blocks = body.replace(/\r/g, "").split(/^(?=\s*(?:链接|鏈接|連結|link|url)\s*[:：])/im).filter(b => b.trim());
  return blocks.map(b => {
    const id = b.match(ID)?.[1];
    if (!id) throw new Error(`${name}：有一段没有 YouTube 链接：${b.trim().slice(0, 40)}`);
    const title = b.match(/^\s*(?:标题|標題|title)\s*[:：]\s*(.+)$/im)?.[1].trim();
    if (!title) throw new Error(`${name}：视频 ${id} 没有写标题`);
    const part = (from, to) => b.match(new RegExp(`^\\s*(?:${from})\\s*[:：]?[ \\t]*([\\s\\S]*?)(?=^\\s*(?:${to})\\s*[:：]|$(?![\\s\\S]))`, "im"))?.[1].trim() || "";
    const desc = part("简介[:：]|簡介[:：]|description[:：]", "字幕|transcript"), sub = part("字幕[:：]|transcript[:：]", "简介|簡介|description");
    const cues = []; let t = 0;
    for (const line of sub.split("\n")) {
      const m = line.trim().match(/^[\[(]?((?:\d+:)?\d{1,3}:\d{2})[\])]?\s*(.*)$/);
      if (m) { t = secs(m[1]); if (m[2]) cues.push([t, m[2]]); } else if (line.trim()) cues.push([t, line]);
    }
    return { id, title, parts: [...chunk(desc.split("\n").map(l => [0, l]), 500), ...chunk(cues)] };
  });
}

function build(files, simplify = s => s) {
  const all = new Map();
  // 同一个视频有几种中文字幕时只用一种，简体优先
  const lang = n => { const i = ["zh-hans", "zh-cn", "zh", "zh-hant", "zh-tw"].indexOf((n.match(/\.([\w-]+)\.(?:srt|vtt)$/i) || [])[1]?.toLowerCase()); return i < 0 ? 9 : i; };
  const best = {}; for (const [n] of files) { const id = /\.(srt|vtt)$/i.test(n) && n.match(/\[([\w-]{11})\]/)?.[1]; if (id && (!best[id] || lang(n) < lang(best[id]))) best[id] = n; }
  files = files.filter(([n]) => { const id = /\.(srt|vtt)$/i.test(n) && n.match(/\[([\w-]{11})\]/)?.[1]; return !id || best[id] === n; });
  for (const [name, body] of files)
    for (const v of (/\.(srt|vtt)$/i.test(name) ? parseSubs : parseText)(name, body)) {
      const old = all.get(v.id) || all.set(v.id, { id: v.id, title: simplify(v.title), parts: [] }).get(v.id);
      old.parts.push(...v.parts.map(([t, x]) => [t, simplify(x)]));
    }
  return [...all.values()].filter(v => v.parts.length);
}
module.exports = { build };

if (require.main === module) {
  const dir = path.join(__dirname, "../videos");
  const files = fs.readdirSync(dir).filter(f => /\.(txt|srt|vtt)$/i.test(f)).sort().map(f => [f, fs.readFileSync(path.join(dir, f), "utf8")]);
  const lib = build(files, require("opencc-js").Converter({ from: "t", to: "cn" }));
  fs.writeFileSync(path.join(__dirname, "../data/library.js"), "// 自动生成，不要手改。运行 npm run build 会用 videos/ 里的文件重新生成。\nwindow.LIBRARY = [\n" + lib.map(v => JSON.stringify(v).replace(/</g, "\\u003c") + ",\n").join("") + "];\n");
  console.log(`整理好 ${lib.length} 个视频，${lib.reduce((n, v) => n + v.parts.length, 0)} 段内容`);
}
