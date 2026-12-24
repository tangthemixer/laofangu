// 搜索逻辑，和页面显示分开，方便测试。
(function (root) {
  // 食材 → 英文，让 chicken、beef 这类词也能搜到
  const EN = { 鸡肉: "chicken", 鸭肉: "duck", 鹅肉: "goose", 鸽子: "pigeon squab", 鸡蛋: "egg", 猪肉: "pork", 五花肉: "pork belly", 排骨: "rib", 猪蹄: "trotter", 牛肉: "beef", 羊肉: "lamb mutton", 鱼: "fish", 虾: "shrimp prawn", 蟹: "crab", 海参: "cucumber", 鲍鱼: "abalone", 海鲜: "seafood", 甲鱼: "turtle", 豆腐: "tofu", 土豆: "potato", 茄子: "eggplant aubergine", 豆角: "bean", 萝卜: "radish daikon", 青菜: "greens vegetable", 白菜: "cabbage", 西红柿: "tomato", 菌菇: "mushroom", 瓜类: "melon squash", 笋: "bamboo", 山药: "yam", 藕: "lotus", 粉条: "vermicelli", 韭菜: "chive", 面条: "noodle", 米饭: "rice", 面粉: "flour dough" };
  const CAT_EN = { 鸡鸭鹅: "poultry", 鱼虾海鲜: "seafood", 蔬菜: "vegetable vegetarian", 主食: "staple", 汤和酱: "soup sauce", 点心甜品: "dessert snack sweet" };
  // 单字或口语 → 食材标签。搜“鸡”只看食材，不会带出鸡蛋、鸡精
  const TAG = { 鸡: "鸡肉", 鸭: "鸭肉", 鹅: "鹅肉", 鸽: "鸽子", 牛: "牛肉", 羊: "羊肉", 猪: "猪肉", 蛋: "鸡蛋", 蘑菇: "菌菇", 菇: "菌菇", 面: "面条", 螃蟹: "蟹", 白萝卜: "萝卜", 饭: "米饭" };
  const SAME = [["番茄", "西红柿"], ["马铃薯", "土豆"], ["洋芋", "土豆"], ["白斩鸡", "白切鸡"], ["鳜鱼", "桂鱼"], ["四季豆", "豆角"], ["水饺", "饺子"], ["炒蛋", "炒鸡蛋"], ["青豆角", "豆角"]];
  const T = "雞蛋魚蝦麵飯湯醬豬馬鈴鮮麼樣熱鍋蔥薑絲燒燜鹹乾鴨餃餡麩餅顏嘗炒醃滷雜點紅黃綠燉頭塊從鱖臘滾濃乳這個還嗎開過濾溫剩讓變軟對鐵膩鍾鐘時間須錢帶腸凍爛兩幾講門難關鍵會樂";
  const S = "鸡蛋鱼虾面饭汤酱猪马铃鲜么样热锅葱姜丝烧焖咸干鸭饺馅麸饼颜尝炒腌卤杂点红黄绿炖头块从鳜腊滚浓乳这个还吗开过滤温剩让变软对铁腻钟钟时间须钱带肠冻烂两几讲门难关键会乐";
  const TS = {}; [...T].forEach((c, i) => (TS[c] = [...S][i]));

  function norm(s) {
    s = [...String(s).toLowerCase()].map(c => TS[c] || c).join("");
    for (const [a, b] of SAME) if (!s.includes(b)) s = s.split(a).join(b);
    return s.replace(/[，。？！、,.?!'"“”‘’:;：；()（）\/-]+/g, " ").replace(/\s+/g, " ").trim();
  }
  const isZh = s => /[\u3400-\u9fff]/.test(s);
  const stem = w => w.length > 3 ? w.replace(/(?:(o)es|s)$/, "$1") : w;
  const words = s => norm(s).split(" ").filter(w => w && !isZh(w)).map(stem);

  // 搜“鸡”不该出现鸡蛋，搜“鱼”不该出现鱼香肉丝
  function zhHas(text, term) {
    if (term === "鸡" || term === "鸡肉") text = text.replace(/鸡(蛋|精|粉|汁|枞)/g, "");
    if (term === "鱼") text = text.replace(/鱼香/g, "");
    if (term === "豆腐") text = text.replace(/麻豆腐/g, "");
    return text.includes(term);
  }
  const ZHSTOP = /我想吃|我想做|我要做|想吃|有什么|有哪些|怎么做|如何做|的做法|做法|的菜谱|菜谱|食谱|所有的?|请问|好吃的|搜索/g;
  const ENSTOP = new Set("a an the all show me some recipe dish with and for of how to cook make i want find in my do can is are what you it".split(" ").map(stem));

  // 每道菜的可搜内容只整理一次
  const cache = new WeakMap();
  function facts(r) {
    let f = cache.get(r);
    if (!f) cache.set(r, (f = {
      name: norm([r.name, ...r.versions.map(v => v.name)].join(" ")), main: new Set(r.main), has: new Set(r.has), cat: r.cat,
      use: norm(r.versions.map(v => v.use || "").join(" ")),
      en: new Set(words((r.en || "") + " " + (CAT_EN[r.cat] || ""))),
    }));
    return f;
  }
  // 一个词和一道菜有多相关：菜名或主料 > 配料 > 用料表里提到
  function fit(f, t) {
    const tag = TAG[t] || t, isTag = tag in EN;
    if (isTag) return f.main.has(tag) ? (f.name.includes(t) ? 4 : 3) : f.has.has(tag) ? 1 : t !== TAG[t] && t.length > 1 && zhHas(f.name, t) ? 3 : 0;
    if (f.cat === t || (t.length > 1 && f.cat.includes(t))) return 3;
    return zhHas(f.name, t) ? 4 : t.length > 1 && zhHas(f.use, t) ? 1 : 0;
  }
  // 英文也一样：chicken 看食材标签，不会带出只用了鸡汤的菜（Chicken Broth…）
  const FOOD_WORDS = new Map();
  for (const [tag, ws] of Object.entries(EN)) for (const w of words(ws)) FOOD_WORDS.set(w, [...(FOOD_WORDS.get(w) || []), tag]);
  const fitEn = (f, w) => {
    const tags = FOOD_WORDS.get(w);
    if (tags) return tags.some(x => f.main.has(x)) ? (f.en.has(w) ? 4 : 3) : tags.some(x => f.has.has(x)) ? 1 : 0;
    return f.en.has(w) ? 3 : 0;
  };

  function searchRecipes(list, query) {
    const q = norm(query);
    if (!q) return list.slice();
    const zh = (q.match(/[\u3400-\u9fff]+/g) || []).map(t => t.replace(ZHSTOP, "")).filter(Boolean);
    const en = words(q).filter(w => !ENSTOP.has(w));
    if (!zh.length && !en.length) return list.slice();
    const rank = test => {
      const out = [];
      list.forEach((r, i) => { const s = test(facts(r)); if (s.length && s.every(Boolean)) out.push([s.reduce((a, b) => a + b, 0) + (r.versions[0].full ? 0.5 : 0), -i, r]); });
      return out.sort((a, b) => b[0] - a[0] || b[1] - a[1]).map(x => x[2]);
    };
    const hit = rank(f => [...zh.map(t => fit(f, t)), ...en.map(w => fitEn(f, w))]);
    if (hit.length) return hit;
    // 一整句话里包含菜名或食材时，也能找到
    const joined = zh.join("");
    const named = list.filter(r => r.name.length > 1 && joined.includes(norm(r.name)));
    if (named.length) return named;
    const tags = [...Object.keys(EN), ...Object.keys(TAG)].filter(t => t.length > 1 && zhHas(joined, t));
    return tags.length ? rank(f => tags.map(t => fit(f, t))) : [];
  }

  const QSTOP = /怎么样|怎么|如何|为什么|什么|才能|才会|可以|应该|多少|请问|一下|好吃|的|才|吗|呢|要|会|做|我|是/g;
  const grams = s => { const g = new Set(); for (const p of s.replace(QSTOP, " ").match(/[\u3400-\u9fff]+/g) || []) for (let i = 0; i < p.length - 1; i++) g.add(p.slice(i, i + 2)); return g; };

  function askSkills(list, question) {
    const q = norm(question), qw = new Set(words(q)), qg = grams(q);
    if (!q) return [];
    const scored = list.map((s, i) => {
      let n = 0;
      for (const k0 of s.k) {
        const k = norm(k0);
        if (isZh(k)) { if (zhHas(q, k)) n += k.length === 1 ? 2.5 : k.length * 1.5; }
        else if (words(k).every(w => qw.has(w))) n += 3;
      }
      const t = norm(s.q), a = norm(s.a);
      if (t === q) n += 100;
      for (const g of qg) n += t.includes(g) ? 2 : a.includes(g) ? 0.5 : 0;
      return [n, -i, s];
    }).filter(x => x[0] >= 2.5).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    return scored.filter(x => x[0] >= scored[0][0] * 0.45).slice(0, 4).map(x => x[2]);
  }

  const videoUrl = v => "https://www.youtube.com/watch?v=" + encodeURIComponent(v[0]) + (v[2] ? "&t=" + Math.floor(v[2]) + "s" : "");
  const channelSearch = q => "https://www.youtube.com/@LaoFanGu/search?query=" + encodeURIComponent(q);
  const api = { EN, ENSTOP, norm, words, isZh, QSTOP, searchRecipes, askSkills, videoUrl, channelSearch };
  if (typeof module !== "undefined") module.exports = api; else root.LFG = api;
})(this);
