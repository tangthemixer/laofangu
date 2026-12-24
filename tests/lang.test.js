const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
global.window = {}; global.document = {};
new Function("window", read("lang.js").replace("})(this);", "})(window);"))(global.window);
const EN = global.window.LANG.EN, zh = /[\u3400-\u9fff]/;

test("界面上的每句中文都有英文", () => {
  const used = [...read("app.js").matchAll(/\bt\(\s*"([^"]+)"/g), ...read("shelf.js").matchAll(/\bt\("([^"]+)"/g), ...read("app.js").matchAll(/(?:label|hint|go|note): "([^"]+)"/g), ...read("app.js").matchAll(/finish\("\w+",[^;]*?"([^"]+)"/g), ...read("app.js").matchAll(/^    \w+: "([^"]+)",$/gm)].map(m => m[1]).filter(s => zh.test(s));
  const html = read("index.html").replace(/<script[\s\S]*?<\/script>|<title>[\s\S]*?<\/title>|<p class="big[\s\S]*?<\/p>/g, "").split("<body>")[1];
  used.push(...html.replace(/<[^>]+>/g, "\n").split("\n").map(s => s.trim()).filter(s => zh.test(s)), ...[...html.matchAll(/aria-label="([^"]+)"/g)].map(m => m[1]));
  assert.ok(used.length > 60); assert.deepEqual([...new Set(used)].filter(s => !EN[s]), []);
  for (const [k, v] of Object.entries(EN)) { assert.ok(!zh.test(v), k); assert.deepEqual((k.match(/\{\d\}/g) || []).sort(), (v.match(/\{\d\}/g) || []).sort(), k); }
});
test("分类和食材标签都有英文", () => {
  require("../data/recipes.js"); const tags = new Set(global.window.RECIPES.flatMap(r => [r.cat, ...r.main, ...r.has]));
  assert.deepEqual([...tags].filter(t => !EN[t]), []);
});
test("英文菜谱和中文对得上：每条都有，步骤数量一样，没有漏翻的中文", () => {
  require("../data/skills.js"); require("../data/en.js"); const { RECIPES, NOTES, SKILLS, EN_DATA: E } = global.window;
  const miss = [];
  for (const v of [...RECIPES.flatMap(r => r.versions), ...NOTES]) { const e = E[v.id + "|" + v.name]; if (!e) { miss.push(v.name); continue; } assert.equal(e.s?.length || 0, v.steps?.length || 0, v.name); assert.ok(!zh.test(JSON.stringify(e)), v.name); assert.equal(!!e.u, !!v.use, v.name); }
  for (const s of SKILLS) E["skill|" + s.q] ? assert.equal(E["skill|" + s.q].s.length, s.videos.length) : miss.push(s.q);
  assert.deepEqual(miss, []); assert.deepEqual(RECIPES.filter(r => !r.en).map(r => r.name), []);
});
