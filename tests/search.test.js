const test = require("node:test"), assert = require("node:assert");
global.window = {};
require("../data/recipes.js"); require("../data/skills.js");
const { searchRecipes, askSkills, videoUrl } = require("../search.js");
const R = window.RECIPES, K = window.SKILLS;
const find = q => searchRecipes(R, q).map(r => r.name), ask = q => askSkills(K, q)[0]?.q;

test("数据完整，视频编号格式正确", () => {
  assert.ok(R.length > 900); assert.equal(new Set(R.map(r => r.name)).size, R.length);
  for (const r of R) { assert.ok(r.name && r.cat && r.versions.length, r.name); for (const v of r.versions) { assert.match(v.id, /^[\w-]{11}$/); assert.match(v.date, /^\d{4}-\d\d-\d\d$/); if (v.full) assert.ok(v.use && v.steps.length, v.name); } }
  for (const s of K) for (const v of s.videos) assert.match(v[0], /^[\w-]{11}$/);
});
test("chicken / 鸡 / 雞 先列出全部以鸡肉为主的菜", () => {
  const main = R.filter(r => r.main.includes("鸡肉")).map(r => r.name).sort();
  assert.ok(main.length > 100);
  for (const q of ["chicken", "Chicken recipes", "鸡", "雞", "鸡肉", "我想吃鸡", "鸡肉的做法"]) {
    const got = find(q); assert.deepEqual(got.slice(0, main.length).sort(), main, q);
    for (const n of got) { const r = R.find(x => x.name === n); assert.ok(r.main.includes("鸡肉") || r.has.includes("鸡肉"), q + n); }
  }
});
test("容易混淆的词", () => {
  assert.ok(!find("鱼").slice(0, 100).includes("鱼香肉丝")); assert.equal(find("鱼香肉丝")[0], "鱼香肉丝");
  assert.ok(!find("egg").includes("地三鲜")); assert.ok(find("eggplant").includes("地三鲜"));
  assert.equal(find("番茄炒蛋")[0], "西红柿炒鸡蛋"); assert.ok(find("tomatoes").includes("西红柿炒鸡蛋"));
  assert.ok(find("鸡 土豆").includes("大盘鸡")); assert.ok(find("chicken potatoes").includes("大盘鸡"));
  assert.ok(find("鸡蛋").slice(0, 40).includes("特色炒鸡蛋")); assert.ok(!find("鸡").includes("特色炒鸡蛋"));
  assert.ok(find("beef").slice(0, 80).includes("红烧牛肉")); assert.ok(find("duck").includes("香酥鸭"));
  assert.ok(find("红烧肉怎么做")[0] === "红烧肉"); assert.ok(find("家里有牛肉和土豆").includes("土豆炖牛肉"));
  assert.ok(find("孜然").length > 3); assert.deepEqual(find("披萨"), []); assert.equal(find("").length, R.length);
});
test("每个技巧问题的第一答案是它自己", () => { for (const s of K) assert.equal(ask(s.q), s.q); });
test("换种说法提问", () => {
  const c = { "为什么我炒的肉总是很柴": "肉丝", "how to make beef tender": "牛肉怎么切", "羊肉膻味太重怎么办": "羊肉怎么去膻", "炒青菜老是出水": "青菜", "how do I cook fried rice": "炒饭", "番茄炒蛋怎么做": "西红柿", "糖色发苦": "糖色", "蒸魚有腥味": "鱼怎么蒸", "how to make chicken stock": "高汤", "饺子馅怎么调": "包子肉馅", "炖排骨要冷水下锅吗": "炖肉焯水", "炒菜老粘锅怎么办": "怎么炒菜不粘锅", "菜做太咸了": "怎么判断咸淡" };
  for (const [q, a] of Object.entries(c)) assert.ok(ask(q)?.startsWith(a), `${q} → ${ask(q)}`);
  for (const q of ["今天天气怎么样", "怎么修电脑", "how to fix my car", "蛋糕怎么烤"]) assert.equal(ask(q), undefined, q);
});
test("可以跳到视频的某一秒", () => assert.equal(videoUrl(["abcdefghijk", "", 95]), "https://www.youtube.com/watch?v=abcdefghijk&t=95s"));
