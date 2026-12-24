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
test("能找到相关资料，包括字幕片段", () => {
  const ix = A.buildIndex(window.RECIPES, window.SKILLS, build([["a.txt", TXT]], t2s));
  const top = (...q) => A.retrieve(ix, q).map(d => d.id);
  assert.equal(top("粽子用什么米")[0], "v:BBBBBBBBBBB:0");
  assert.ok(top("为什么我炒的肉很柴", "上浆", "嫩").slice(0, 3).includes("s:肉丝、肉片怎么炒才嫩？"));
  assert.ok(top("冰箱里只有鸡蛋和西红柿，能做什么").slice(0, 3).includes("r:西红柿炒鸡蛋"));
  assert.ok(top("chicken with potatoes").slice(0, 2).includes("r:大盘鸡"));
  assert.deepEqual(top("zzz"), []); assert.ok(top("鸡").length <= 14);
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
