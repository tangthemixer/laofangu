// 搜索逻辑，和页面显示分开，方便测试。
(function (root) {
  // 食材 → 英文，让 chicken、beef 这类词也能搜到
  const EN = { 鸡肉: "chicken", 鸡蛋: "egg", 猪肉: "pork", 五花肉: "pork belly", 里脊: "tenderloin", 排骨: "rib", 猪肝: "pork liver", 牛肉: "beef", 牛腩: "brisket", 羊肉: "lamb mutton", 羊排: "lamb chop", 鱼: "fish", 虾: "shrimp prawn", 海鲜: "seafood", 毛蚶子: "clam", 豆腐: "tofu", 土豆: "potato", 茄子: "eggplant aubergine", 青椒: "pepper", 辣椒: "chili spicy", 豆角: "bean", 萝卜: "radish daikon", 胡萝卜: "carrot", 青菜: "greens vegetable", 素菜: "vegetable vegetarian", 西红柿: "tomato", 木耳: "fungus", 笋: "bamboo", 葱: "scallion", 姜: "ginger", 面条: "noodle", 米饭: "rice", 面粉: "flour dough", 花生: "peanut", 韭菜: "chive", 红酒: "wine", 橙子: "orange" };
  const SAME = [["番茄", "西红柿"], ["马铃薯", "土豆"], ["洋芋", "土豆"], ["白斩鸡", "白切鸡"], ["鳜鱼", "桂鱼"], ["四季豆", "豆角"], ["水饺", "饺子"], ["炒蛋", "炒鸡蛋"], ["虾仁", "虾"], ["猪柳", "里脊"]];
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
    if (term === "鸡" || term === "鸡肉") text = text.replace(/鸡蛋/g, "");
    if (term === "鱼") text = text.replace(/鱼香/g, "");
    if (term === "豆腐") text = text.replace(/麻豆腐/g, "");
    return text.includes(term);
  }
  const ZHSTOP = /我想吃|我想做|我要做|想吃|有什么|有哪些|怎么做|如何做|的做法|做法|的菜谱|菜谱|食谱|所有的?|请问|好吃的|搜索/g;
  const ENSTOP = new Set("a an the all show me some recipe dish with and for of how to cook make i want find in my do can is are what you it".split(" ").map(stem));

  function searchRecipes(list, query) {
    const q = norm(query);
    if (!q) return list.slice();
    const zh = (q.match(/[\u3400-\u9fff]+/g) || []).map(t => t.replace(ZHSTOP, "")).filter(Boolean);
    const en = words(q).filter(w => !ENSTOP.has(w));
    if (!zh.length && !en.length) return list.slice();
    const out = [];
    for (const r of list) {
      const name = norm(r.name), text = [name, r.cat === "鸡" ? "鸡肉" : r.cat, ...r.tags].join(" ");
      const ens = new Set(words(r.en + " " + r.tags.map(t => EN[t] || "").join(" ")));
      if (zh.every(t => zhHas(text, t)) && en.every(w => ens.has(w)))
        out.push([(zh.some(t => zhHas(name, t)) ? 2 : 0) + (r.tags[0] && zh.concat(en).some(t => zhHas(r.tags[0], t) || words(EN[r.tags[0]] || "").includes(t)) ? 1 : 0), r]);
    }
    if (out.length) return out.sort((a, b) => b[0] - a[0]).map(x => x[1]);
    // 一整句话里包含菜名或食材时，也能找到
    const joined = zh.join("");
    const byName = list.filter(r => joined.includes(norm(r.name)));
    if (byName.length) return byName;
    const all = [...new Set(list.flatMap(r => r.tags))].filter(t => zhHas(joined, t) || (t.length === 2 && t[1] === "肉" && zhHas(joined, t[0])));
    return all.length ? list.filter(r => all.every(t => r.tags.includes(t))) : [];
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
