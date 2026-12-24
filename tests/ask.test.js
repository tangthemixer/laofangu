const test = require("node:test"), assert = require("node:assert");
global.window = {};
require("../data/recipes.js"); require("../data/skills.js");
const A = require("../ask.js"), { build } = require("../tools/build-library.js");
const t2s = require("opencc-js").Converter({ from: "t", to: "cn" });

const TXT = `链接：https://www.youtube.com/watch?v=AAAAAAAAAAA
标题：測試影片甲
简介：
用料：牛腩 500克
步骤：先焯水
字幕：
0:00
大家好
1:05
這個牛腩要冷水下鍋
链接：https://youtu.be/BBBBBBBBBBB?si=x
标题：测试视频乙
字幕：
[1:02:03] 包粽子要用糯米
`;
test("整理视频资料：多个视频、繁转简、时间", () => {
  const lib = build([["a.txt", TXT], ["丙 [CCCCCCCCCCC].zh.srt", "1\n00:01:10,500 --> 00:01:12,000\n<i>月饼</i>要醒面\n\n2\n00:01:12,000 --> 00:01:13,000\n月饼要醒面\n"]], t2s);
  assert.deepEqual(lib, [
    { id: "AAAAAAAAAAA", title: "测试影片甲", parts: [[0, "用料：牛腩 500克 步骤：先焯水"], [0, "大家好 这个牛腩要冷水下锅"]] },
    { id: "BBBBBBBBBBB", title: "测试视频乙", parts: [[3723, "包粽子要用糯米"]] },
    { id: "CCCCCCCCCCC", title: "丙", parts: [[70, "月饼要醒面"]] },
  ]);
  assert.throws(() => build([["x.txt", "链接：没有\n标题：a"]]), /没有 YouTube 链接/);
});
test("自动字幕：去掉滚动重复，多种中文只用一种", () => {
  const vtt = "WEBVTT\nKind: captions\n\n00:00:01.000 --> 00:00:03.000 align:start position:0%\n \n先<00:00:01.500><c>焯水</c>\n\n00:00:03.000 --> 00:00:03.010 align:start\n先焯水\n \n\n00:00:03.010 --> 00:00:05.000\n先焯水\n再<c>下锅</c>\n";
  const lib = build([["甲 [AAAAAAAAAAA].zh-Hant.vtt", vtt.replace("焯水", "繁體")], ["甲 [AAAAAAAAAAA].zh-Hans.vtt", vtt]]);
  assert.deepEqual(lib, [{ id: "AAAAAAAAAAA", title: "甲", parts: [[1, "先焯水 再下锅"]] }]);
});
test("能找到相关资料，包括字幕片段", () => {
  const ix = A.buildIndex(window.RECIPES, window.SKILLS, build([["a.txt", TXT]], t2s), window.NOTES);
  const got = (...q) => A.retrieve(ix, q), top = (...q) => got(...q).map(d => d.title);
  assert.ok(got("牛腩要冷水下锅吗").some(d => d.id.startsWith("v:AAAAAAAAAAA")));
  assert.ok(top("为什么我炒的肉很柴", "上浆", "嫩").slice(0, 4).includes("肉丝、肉片怎么炒才嫩？"));
  assert.ok(top("冰箱里只有鸡蛋和西红柿，能做什么").slice(0, 3).some(t => /西红柿炒/.test(t)));
  assert.ok(top("chicken with potatoes", "大盘鸡", "土豆烧鸡").slice(0, 3).some(t => /大盘鸡/.test(t)));
  assert.ok(top("红烧肉怎么做", "红烧肉").slice(0, 3).every(t => /红烧肉/.test(t)));
  assert.ok(top("鱼香汁怎么调").slice(0, 2).some(t => /鱼香汁/.test(t)));
  assert.deepEqual(top("zzz"), []);
  const d = got("鸡", "猪肉", "酱油"); assert.ok(d.length <= 14 && d.reduce((n, x) => n + x.text.length, 0) < 13000);
});
test("菜谱资料：没有配方的不冒充完整", () => {
  const { build: b } = require("../tools/build-recipes.js");
  const { list, notes } = b("## 2020-01-01 甲\n- 来源：https://www.youtube.com/watch?v=AAAAAAAAAAA\n- 资料来源：仅视频简介（无字幕）\n\n### 測試雞\n**配方**：简介未给出（无字幕，口述配方未收录）\n**步骤**：简介未给出（无字幕，口述步骤未收录）\n**要点**：皮脆肉嫩，非常好吃（简介语）。\n### 附：怎么切葱\n**要点**：斜着切成小片。\n");
  assert.equal(list[0].name, "测试鸡"); assert.deepEqual(list[0].versions[0], { name: "测试鸡", id: "AAAAAAAAAAA", date: "2020-01-01", tips: "皮脆肉嫩，非常好吃。" });
  assert.equal(notes[0].name, "怎么切葱");
});
test("追问时来源编号不变，新来源接着排", () => {
  const s = [], d = n => ({ id: n, title: n, text: "x", videos: [["AAAAAAAAAAA", n]] });
  assert.match(A.addSources(s, [d("a"), d("b")])[1], /^\[2\]/);
  const l = A.addSources(s, [d("b"), d("c")]); assert.match(l[0], /^\[2\]/); assert.match(l[1], /^\[3\]/);
});
test("显示回答：引用变链接，假编号去掉，代码被转义", () => {
  const s = [{ videos: [["AAAAAAAAAAA", "", 65]] }];
  const h = A.renderAnswer("好 [1][9]\n## 用料\n- **盐** 少许【1】\n1. <img src=x onerror=alert(1)>", s);
  assert.ok(h.includes("v=AAAAAAAAAAA&amp;t=65s")); assert.ok(!h.includes("[9]")); assert.ok(!h.includes("<img")); assert.ok(h.includes("<h3>用料</h3><ul><li><strong>盐</strong>"));
  assert.deepEqual(A.cited("a[1, 9] b[1]", s), [1]);
});
