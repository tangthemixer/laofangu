// 运行：node --test tests/search.test.js
const test = require("node:test"), assert = require("node:assert");
global.window = {};
require("../data/recipes.js"); require("../data/skills.js");
const { searchRecipes, askSkills, videoUrl } = require("../search.js");
const R = window.RECIPES, K = window.SKILLS;
const find = q => searchRecipes(R, q).map(r => r.name), ask = q => askSkills(K, q)[0]?.q;

test("数据完整，视频编号格式正确", () => {
  assert.equal(new Set(R.map(r => r.name)).size, R.length);
  for (const x of [...R, ...K]) { assert.ok(x.videos.length); for (const v of x.videos) assert.match(v[0], /^[\w-]{11}$/, JSON.stringify(v)); }
  for (const r of R) assert.ok(r.name && r.en && r.cat && r.tags.length && r.note);
});
test("chicken / 鸡 / 雞 找到所有鸡肉菜，而且只有鸡肉菜", () => {
  const all = R.filter(r => r.tags.includes("鸡肉")).map(r => r.name).sort();
  for (const q of ["chicken", "Chicken recipes", "鸡", "雞", "鸡肉", "我想吃鸡", "鸡肉的做法"]) assert.deepEqual(find(q).sort(), all, q);
});
test("容易混淆的词", () => {
  assert.ok(!find("鱼").includes("鱼香肉丝")); assert.ok(find("鱼香").includes("鱼香肉丝"));
  assert.ok(!find("egg").includes("地三鲜")); assert.ok(find("eggplant").includes("地三鲜"));
  assert.ok(find("番茄炒蛋").includes("西红柿炒鸡蛋")); assert.ok(find("tomatoes").includes("西红柿炒鸡蛋"));
  assert.deepEqual(find("鸡 土豆"), ["大盘鸡"]); assert.deepEqual(find("chicken potatoes"), ["大盘鸡"]);
  assert.ok(find("家里有牛肉和辣椒").includes("水煮牛肉"));
  assert.deepEqual(find("披萨"), []); assert.equal(find("").length, R.length);
});
test("每个技巧问题的第一答案是它自己", () => { for (const s of K) assert.equal(ask(s.q), s.q); });
test("换种说法提问", () => {
  const c = { "为什么我炒的肉总是很柴": "肉丝", "how to make beef tender": "牛肉怎么切", "羊肉膻味太重怎么办": "羊肉怎么去膻", "炒青菜老是出水": "青菜", "how do I cook fried rice": "炒饭", "番茄炒蛋怎么做": "西红柿", "糖色发苦": "糖色", "蒸魚有腥味": "鱼怎么蒸", "how to make chicken stock": "高汤", "饺子馅怎么调": "包子肉馅", "炖排骨要冷水下锅吗": "炖肉焯水" };
  for (const [q, a] of Object.entries(c)) assert.ok(ask(q)?.startsWith(a), `${q} → ${ask(q)}`);
  for (const q of ["今天天气怎么样", "怎么修电脑", "how to fix my car", "蛋糕怎么烤"]) assert.equal(ask(q), undefined, q);
});
test("可以跳到视频的某一秒", () => assert.equal(videoUrl(["abcdefghijk", "", 95]), "https://www.youtube.com/watch?v=abcdefghijk&t=95s"));
