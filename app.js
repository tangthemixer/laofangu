{
  const { searchRecipes, askSkills, videoUrl, channelSearch } = window.LFG;
  const $ = id => document.getElementById(id);
  const { esc } = window.ASK;
  const { t } = window.LANG, isEn = () => window.LANG.now === "en";
  // 菜谱、技巧的英文内容；没有英文就显示中文
  const enOf = key => (isEn() ? window.EN_DATA?.[key] : null);
  const V = v => { const e = enOf(v.id + "|" + v.name); return e ? { ...v, name: e.n, use: e.u || v.use, steps: e.s?.length ? e.s : v.steps, tips: e.t || v.tips } : v; };
  const dishName = r => (isEn() && r.en) || r.name;
  const VIEWS = {
    recipes: { label: "想做什么菜？", hint: "例如：鸡、牛肉、chicken", go: "搜索", chips: ["鸡", "五花肉", "土豆", "虾", "辣椒", "chicken"], chipsEn: ["chicken", "pork belly", "potato", "shrimp", "tofu", "noodles"] },
    ask: { label: "做饭的事，随便问", hint: "例如：肉丝怎么炒才嫩？", go: "提问", chips: ["为什么我炒的肉总是很柴？", "冰箱里有土豆和牛肉，能做什么？", "第一次做红烧肉，怎么做？", "How do I make tofu taste good?"], chipsEn: ["Why is my stir-fry meat dry?", "What can I make with beef and potatoes?", "How do I make red-braised pork?", "How do I cook tofu?"] },
  };
  const typed = { recipes: "", ask: "" };
  let view = "ask", cat = null;
  // 分类：[网址里的名字, 标签文字, 菜谱分类]
  const TABS = [["ask", "智能问答"], ["recipes", "全部菜谱"], ["poultry", "鸡鸭鹅", "鸡鸭鹅"], ["pork", "猪肉", "猪肉"], ["beef-lamb", "牛羊肉", "牛羊肉"], ["seafood", "鱼虾海鲜", "鱼虾海鲜"], ["egg-tofu", "蛋和豆腐", "蛋和豆腐"], ["vegetables", "蔬菜", "蔬菜"], ["staple", "主食", "主食"], ["soup-sauce", "汤和酱", "汤和酱"], ["dessert", "点心甜品", "点心甜品"]];

  const icon = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="var(--red)"/><path d="M10 7.5v11l9-5.5z" fill="var(--tri,#fff)"/></svg>';
  const link = (href, text) => `<a class="video" href="${esc(href)}" target="_blank" rel="noopener">${icon}<span>${esc(text)}</span></a>`;
  const list = (tag, a) => `<${tag}>${a.map(i => `<li>${esc(i)}</li>`).join("")}</${tag}>`;

  // 菜品照片：直接引用 YouTube 上这个视频的封面图。取不到时（断网、在 Claude 里打开）就不显示
  const photo = (id, big) => window.claude?.use ? "" : `<span class="photo${big ? " hi" : ""}"><img src="https://i.ytimg.com/vi/${id}/${big ? "maxresdefault" : "hqdefault"}.jpg" alt="" loading="${big ? "eager" : "lazy"}" decoding="async"></span>`;
  const small = img => { img.parentElement.classList.remove("hi"); img.src = img.src.replace("maxresdefault", "hqdefault"); };
  document.addEventListener("error", e => { const p = e.target.parentElement; if (!p?.classList?.contains("photo")) return; p.classList.contains("hi") ? small(e.target) : (p.closest(".tape")?.classList.remove("pic"), p.remove()); }, true);
  // 没有大图的视频，YouTube 会给一张 120 像素宽的灰图，这时换小图
  document.addEventListener("load", e => { if (e.target.parentElement?.classList?.contains("hi") && e.target.naturalWidth <= 120) small(e.target); }, true);

  // 一道菜的一个版本：用料、步骤、要点收在折叠里，视频链接在外面
  function version(v0, r) {
    const v = V(v0), label = (v0.name === r.name ? "" : v.name + " · ") + v.date;
    return link(videoUrl([v.id]), label) + (v.use || v.steps || v.tips ? `<details><summary>${t(v.steps ? "用料和做法" : v.use ? "用料" : "视频简介")}</summary>${
      v.use ? `<h4>${t("用料")}</h4>${list("ul", v.use.split(/[；;]/).map(x => x.trim()).filter(Boolean))}` : ""}${v.steps ? `<h4>${t("做法")}</h4>${list("ol", v.steps)}` : ""}${v.tips ? `<h4>${t("要点")}</h4><p>${esc(v.tips)}</p>` : ""}</details>` : "");
  }
  function recipeCard(r, big) {
    const full = r.versions.filter(v => v.full), first = full.length ? full.slice(0, 1) : r.versions.slice(0, 1), rest = r.versions.filter(v => !first.includes(v));
    const other = isEn() ? `<p class="en" lang="zh">${esc(r.name)}</p>` : r.en ? `<p class="en" lang="en">${esc(r.en)}</p>` : "";
    return `<article>${photo(first[0].id, big === true)}<h2>${esc(dishName(r))}</h2>${other}<p class="tags">${[...r.main, ...r.has].slice(0, 6).map(x => esc(isEn() ? t(x).toLowerCase() : x)).join(isEn() ? ", " : "、")}</p>${
      full.length ? "" : `<p class="thin">${t("这道菜的文字资料还不全，请看视频。")}</p>`}${first.map(v => version(v, r)).join("")}${
      rest.length ? `<details class="more"><summary>${t("另外 {0} 个版本", rest.length)}</summary>${rest.map(v => version(v, r)).join("")}</details>` : ""}</article>`;
  }
  function skillCard(s) {
    const e = enOf("skill|" + s.q);
    return `<article class="tip">${photo(s.videos[0][0])}<h2>${esc(e ? e.n : s.q)}</h2><p class="note-text">${esc(e ? e.t : s.a)}</p>${s.videos.map((v, i) => link(videoUrl(v), e?.s[i] || v[1])).join("")}</article>`;
  }
  const grid = html => `<div class="grid">${html}</div>`;
  const onChannel = q => link(channelSearch(q), t("去老饭骨频道搜索“{0}”", q));

  // 菜很多，一次只显示一部分
  const PAGE = 40;
  let shown = PAGE, lastKey = "";
  function render() {
    const key = view + cat + typed.recipes;
    if (key !== lastKey) { shown = PAGE; lastKey = key; }
    if (view === "ask") return renderTalk();
    const q = typed.recipes.trim(), found = searchRecipes(window.RECIPES, q).filter(r => q || !cat || r.cat === cat);
    $("count").textContent = !q ? (cat ? t("{0} {1} 道菜", t(cat), found.length) : t("一共 {0} 道菜", found.length)) : found.length ? t("“{0}”找到 {1} 道菜", q, found.length) : t("还没有收录“{0}”", q);
    const page = found.slice(0, shown);
    shelve(found, q ? found[0] : null);
    $("results").innerHTML = found.length ? grid(page.map(r => recipeCard(r)).join("")) + (found.length > shown ? `<button type="button" class="plain wide" data-next>${t("再看 {0} 道（还有 {1} 道）", Math.min(PAGE, found.length - shown), found.length - shown)}</button>` : "") : `<div class="empty"><p>${t("换一个食材试试，或者直接去频道里找。")}</p>${onChannel(q)}</div>`;
  }

  // ---------- 录像带架 ----------
  const ALL = window.RECIPES.filter(r => r.versions[0].full);
  let shelf = null, shelved = null;
  function shelve(list, first) { const key = list.map(r => r.name).join(); if (shelf && key !== shelved) { shelved = key; shelf.show(list, first); } }
  function openTape(r) {
    $("tape-body").innerHTML = recipeCard(r, true);
    $("tape-body").querySelector("h2").id = "tape-title";
    $("tape-body").querySelector("details:not(.more)")?.setAttribute("open", "");
    $("tape").showModal(); $("tape").scrollTop = 0;
  }
  shelf = window.SHELF.create({
    stage: $("stage"), range: $("range"), dot: $("dot"), onOpen: openTape, name: dishName, t, photo,
    onChange(r, i, n) {
      $("play").hidden = !r;
      $("tape-name").textContent = r ? dishName(r) : t("没有找到带子"); $("tape-en").textContent = r ? (isEn() ? r.name : r.en || "") : "";
      $("tape-meta").textContent = r ? `${r.versions[0].date.replaceAll("-", ".")} — ${t(r.cat)}${r.versions.length > 1 ? " — " + t("{0} 个版本", r.versions.length) : ""}` : t("换个词试试");
      $("prev").disabled = !r || !i; $("next").disabled = !r || i === n - 1;
      if (r) $("tape-video").href = videoUrl([r.versions[0].id]);
    },
  });
  { const [a, b] = window.SHELF.YEARS; $("ticks").innerHTML = Array.from({ length: (b - a) * 4 + 1 }, (_, i) => `<span${i % 4 ? "" : ` class="y"`} style="left:${i / (b - a) / 4 * 100}%">${i % 4 ? "" : a + i / 4}</span>`).join(""); }
  $("prev").addEventListener("click", () => shelf.step(-1));
  $("next").addEventListener("click", () => shelf.step(1));
  $("tape-open").addEventListener("click", () => openTape(shelf.current()));
  $("tape-close").addEventListener("click", () => $("tape").close());
  $("tape").addEventListener("click", e => { if (e.target === $("tape")) $("tape").close(); });

  // ---------- 智能问答 ----------
  // talk.items：[{q, text, state: "busy" | "done" | "stopped" | "plain", note}]；turns：发给 AI 的对话；sources：来源表
  const { buildIndex, retrieve, keywordPrompt, RULES, addSources, questionTurn, cited, renderAnswer } = window.ASK;
  const empty = () => ({ items: [], turns: [], sources: [] });
  let talk = empty(), ctl = null, index = null;
  // 在 Claude 里打开：直接用打开网页的人自己的 Claude。装在别处：用设置里连接的 AI。
  const { PROVIDERS, connect, listModels, checkBase, store } = window.AI;
  const inClaude = !!window.claude?.use;
  const ready = inClaude ? window.claude.use("sample").catch(() => null) : Promise.resolve(null);
  const getAi = async () => { const c = !inClaude && store.load(); return c ? connect(c) : ready; };

  const WHY = {
    rate_limited: "现在问得太多了，或者你的 Claude 用量到上限了，过一会儿再试。",
    session_expired: "登录过期了，请重新登录 Claude 再问。",
    refused: "这个问题 AI 没法回答，换个做饭问题试试。",
    prompt_too_large: "这段对话太长了，请在最上面重新提问。",
    bad_key: "密钥不对，或者没有权限。请在“AI 设置”里检查。",
    no_credit: "你的 AI 账户余额不足，充值后再试。",
    bad_model: "找不到这个模型，请在“AI 设置”里换一个。",
    bad_url: "AI 服务的网址不对，请在“AI 设置”里检查。",
    network: "连不上 AI 服务。请检查网络；如果是自己填的网址，它可能不允许网页直接连接。",
  };
  const OFF = ["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"];

  const find = queries => retrieve(index ||= buildIndex(window.RECIPES, window.SKILLS, window.LIBRARY, window.NOTES), queries);

  // 不连接也能用：把规则、资料、视频链接和问题一起复制，粘贴到任何 AI
  function promptFor(q) {
    const src = [], lines = addSources(src, find([q]));
    return `${RULES}\n9. 回答最后列出用到的视频链接。\n\n${questionTurn(q, lines)}\n\n编号对应的视频：\n${src.map((s, i) => `[${i + 1}] ${videoUrl(s.videos[0])}`).join("\n")}`;
  }

  function answerHtml(it) {
    const src = talk.sources, used = cited(it.text, src);
    let h = it.text ? renderAnswer(it.text, src) : "";
    if (it.state === "busy") h += `<p class="busy" role="status">${esc(t(it.note))}</p><button type="button" class="plain" data-stop>${t("停止")}</button>`;
    else if (it.note) h += `<p class="notice">${esc(t(it.note))}</p>`;
    if (it.state === "plain") {
      h += `<p class="acts">${inClaude ? "" : `<button type="button" class="plain" data-settings>${t("连接我的 AI")}</button> `}<button type="button" class="plain" data-copy="${talk.items.indexOf(it)}">${t("复制给我的 AI")}</button></p>`;
      const s = askSkills(window.SKILLS, it.q), r = searchRecipes(window.RECIPES, it.q);
      h += s.map(x => skillCard(x)).join("") || (r.length < window.RECIPES.length ? r.slice(0, 4).map(x => recipeCard(x)).join("") : "");
      h += onChannel(it.q);
    } else if (it.state !== "busy" && used.length) {
      const seen = new Set();
      h += `<h3>${t("去看视频")}</h3><div class="watch">` + used.map(n => {
        const v = src[n - 1].videos[0], url = videoUrl(v);
        if (seen.has(url)) return "";
        seen.add(url);
        const at = v[2] ? t("（从 {0} 开始）", Math.floor(v[2] / 60) + ":" + String(Math.floor(v[2] % 60)).padStart(2, "0")) : "";
        // 来源编号形如 r:视频编号菜名、n:视频编号技巧、s:问题
        const s = src[n - 1], e = s.id[0] === "s" ? enOf("skill|" + s.title) : enOf(v[0] + "|" + s.id.slice(13)), title = e ? e.n : s.title;
        const more = /^\d{4}-/.test(v[1]) ? " · " + v[1] : s.title === v[1] ? "" : " " + (e?.s?.[0] && s.id[0] === "s" ? e.s[0] : v[1]);
        return `<div>${photo(v[0])}${link(url, `${n}. ${title}${more}${at}`)}</div>`;
      }).join("") + "</div>";
    }
    return h;
  }

  function renderTalk() {
    shelve(ALL, window.RECIPES.find(r => r.name === "宫保鸡丁"));
    if (!talk.items.length) {
      $("count").textContent = t("常见的做饭技巧");
      $("results").innerHTML = grid(window.SKILLS.map(s => skillCard(s)).join(""));
      return;
    }
    $("count").textContent = "";
    $("results").innerHTML = talk.items.map((it, i) => `<section class="qa sheet"><h2>${esc(it.q)}</h2><div id="a${i}">${answerHtml(it)}</div></section>`).join("") +
      `<form id="more"><label for="mq">${t("继续追问")}</label><div class="field"><input id="mq" autocomplete="off" enterkeyhint="send" placeholder="${t("例如：没有黄酒怎么办？")}"><button>${t("追问")}</button></div></form>`;
    $("more").hidden = talk.items.at(-1).state === "busy";
  }

  async function ask(q, fresh) {
    ctl?.abort();
    if (fresh) talk = empty();
    const mine = talk, c = (ctl = new AbortController()), it = { q, text: "", state: "busy", note: "正在找相关的视频资料……" };
    const earlier = mine.items.map(x => x.q);
    mine.items.push(it);
    renderTalk();
    const at = "a" + (mine.items.length - 1);
    const paint = () => { if (talk === mine && view === "ask" && $(at)) $(at).innerHTML = answerHtml(it); };
    const finish = (state, note) => { it.state = state; it.note = note; if (talk === mine && view === "ask") renderTalk(); };
    reveal($(at)?.parentElement);

    try {
      const sample = await getAi();
      if (c.signal.aborted) throw { code: "cancelled" };
      if (!sample) return finish("plain", inClaude ? "暂时连不上 Claude，先给你关键词搜索的结果。" : "还没有连接 AI，先给你关键词搜索的结果。");
      // 第一步：让 AI 把口语问题变成搜索词。失败也没关系，用原话搜。
      let terms = [];
      try {
        const k = await sample.json(keywordPrompt(q, earlier), { modelTier: "quick", signal: c.signal });
        if (Array.isArray(k)) terms = k.filter(x => typeof x === "string").slice(0, 8);
      } catch (e) { if (e.code === "cancelled" || OFF.includes(e.code) || WHY[e.code]) throw e; }
      // 第二步：找资料。第三步：根据资料回答。
      const turn = { role: "user", content: questionTurn(q, addSources(mine.sources, find([q, ...terms]))) };
      it.note = "正在整理回答……"; paint();
      const { text, truncated } = await sample([{ role: "user", content: RULES }, ...mine.turns.slice(-6), turn], {
        cache: false, signal: c.signal, onText: u => { it.text = u.text; it.note = "正在写……"; paint(); },
      });
      it.text = text;
      mine.turns.push(turn, { role: "assistant", content: text });
      finish("done", truncated ? "回答太长被截断了，可以追问剩下的部分。" : "");
    } catch (e) {
      it.text = e.text && e.code !== "refused" ? it.text : "";
      if (e.code === "cancelled") finish("stopped", "已停止。");
      else if (OFF.includes(e.code)) finish("plain", "没有获得使用 AI 的许可，先给你关键词搜索的结果。");
      else finish("stopped", WHY[e.code] || "AI 回答中断了，请再问一次。");
    }
  }

  // 内容不在眼前时（比如手机上，答案在提问框下面）才滚动过去
  function reveal(el) { const y = el?.getBoundingClientRect().top; if (y < 0 || y > innerHeight * 0.5) scrollBy({ top: y - 28, behavior: calm.matches ? "auto" : "smooth" }); }
  const now = () => TABS.find(t => "#" + t[0] === location.hash) || TABS[0];
  function show() {
    const tab = now(), v = VIEWS[(view = tab[0] === "ask" ? "ask" : "recipes")];
    cat = tab[2] || null;
    if (cat) typed.recipes = "";
    for (const v of ["ask", "recipes"]) v === view ? $("nav-" + v).setAttribute("aria-current", "page") : $("nav-" + v).removeAttribute("aria-current");
    $("tabs").hidden = view === "ask";
    $("tabs").innerHTML = TABS.slice(1).map(x => `<a href="#${x[0]}"${x === tab ? ' aria-current="page"' : ""}>${esc(window.LANG.t(x[1]))}</a>`).join("");
    const on = $("tabs").querySelector("[aria-current]"); if (on) $("tabs").scrollLeft = on.offsetLeft - 60;
    $("label").textContent = t(v.label); $("q").placeholder = t(v.hint); $("go").textContent = t(v.go); $("q").value = typed[view];
    $("chips").innerHTML = (isEn() ? v.chipsEn : v.chips).map(c => `<button type="button">${esc(c)}</button>`).join("");
    render();
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // 在某个分类里开始搜索时，改为搜全部菜谱
  const toAll = () => { if (cat) { const q = typed.recipes; history.replaceState(null, "", "#recipes"); cat = null; show(); typed.recipes = q; } };
  const submit = q => { typed[view] = q; if (view === "recipes") { toAll(); $("q").value = q; render(); } else if (q.trim()) ask(q.trim(), true); };
  $("q").addEventListener("input", e => { const q = typed[view] = e.target.value; if (view === "recipes") { toAll(); $("q").value = q; render(); } });
  $("form").addEventListener("submit", e => { e.preventDefault(); submit($("q").value); $("q").blur(); if (view === "recipes") reveal($("count")); });
  $("chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { submit($("q").value = b.textContent); if (view === "recipes") reveal($("count")); } });
  $("results").addEventListener("submit", e => { e.preventDefault(); const q = $("mq").value.trim(); if (q) ask(q, false); });
  // 回答在不断刷新，按下就停，不等松手
  for (const type of ["pointerdown", "click"]) $("results").addEventListener(type, e => { if (e.target.closest("[data-stop]")) ctl?.abort(); });
  $("results").addEventListener("click", async e => {
    if (e.target.closest("[data-next]")) { const n = shown; shown += PAGE; render(); $("results").querySelectorAll(".grid > article")[n]?.querySelector("a")?.focus(); return; }
    if (e.target.closest("[data-settings]")) return openSettings();
    const b = e.target.closest("[data-copy]"); if (!b) return;
    try { await navigator.clipboard.writeText(promptFor(talk.items[+b.dataset.copy].q)); b.textContent = t("已复制，去粘贴给你的 AI"); }
    catch { b.textContent = t("浏览器不允许复制"); }
  });
  addEventListener("hashchange", show);

  // 点“智能问答”：滚到提问框并把光标放进去；点“全部菜谱”：滚到搜索和分类
  function jump(name) {
    if (now()[0] !== name) location.hash = name;
    show();
    document.querySelector(".ask").scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
    if (name !== "ask") return;
    $("q").focus({ preventScroll: true });
    const f = document.querySelector(".ask .field"); f.classList.remove("ping"); void f.offsetWidth; f.classList.add("ping");
  }
  for (const name of ["ask", "recipes"]) $("nav-" + name).addEventListener("click", e => { e.preventDefault(); jump(name); });

  // 中英文切换
  function repaint() { window.LANG.paint(); $("lang").textContent = isEn() ? "中文" : "English"; $("lang").lang = isEn() ? "zh" : "en"; saved(); options(); shelved = null; shelf.refresh(); show(); }
  $("lang").addEventListener("click", async () => { $("lang").disabled = true; await window.LANG.set(isEn() ? "zh" : "en"); $("lang").disabled = false; repaint(); });

  // ---------- AI 设置 ----------
  const dlg = $("settings"), say = (t, bad) => { $("ai-msg").textContent = t; $("ai-msg").classList.toggle("bad", !!bad); };
  const form = () => ({ provider: $("ai-provider").value, base: $("ai-base").value.trim(), key: $("ai-key").value.trim(), model: $("ai-model").value.trim() });
  const saved = () => { const c = store.load(); $("ai-open").textContent = inClaude ? t("正在用你的 Claude") : c ? t("AI：{0}", t(PROVIDERS[c.provider].name).replace(/\s*[（(].*/, "")) : t("连接我的 AI"); $("ai-forget").hidden = !c; };
  function pick(keep) {
    const p = PROVIDERS[$("ai-provider").value];
    $("row-base").hidden = !p.custom; $("row-key").hidden = !!p.noKey;
    $("ai-help").innerHTML = p.keyUrl ? `<a href="${esc(p.keyUrl)}" target="_blank" rel="noopener">${esc(t("去 {0} 创建密钥", t(p.name).replace(/\s*[（(].*/, "")))}</a>` : t(p.noKey ? "先在电脑上打开 Ollama，并允许网页访问（设置 OLLAMA_ORIGINS）。" : "填服务商给你的接口网址和密钥。");
    if (!keep) { $("ai-key").value = $("ai-base").value = $("ai-model").value = ""; }
    $("ai-models").innerHTML = ""; say("");
  }
  function openSettings() {
    const c = store.load();
    $("ai-provider").value = c?.provider || "claude"; pick();
    if (c) { $("ai-key").value = c.key; $("ai-base").value = c.base; $("ai-model").value = c.model; }
    dlg.showModal();
  }
  const options = () => { $("ai-provider").innerHTML = Object.entries(PROVIDERS).map(([k, p]) => `<option value="${k}">${esc(t(p.name))}</option>`).join(""); };
  $("ai-provider").addEventListener("change", () => pick());
  $("ai-open").addEventListener("click", openSettings);
  $("ai-open").disabled = inClaude;
  $("ai-close").addEventListener("click", () => dlg.close());
  $("ai-forget").addEventListener("click", () => { store.clear(); saved(); pick(); say(t("已删除密钥。")); });
  $("ai-form").addEventListener("submit", async e => {
    e.preventDefault();
    const c = form(), p = PROVIDERS[c.provider], b = $("ai-save");
    if (!p.noKey && !p.custom && !c.key) return say(t("请先填密钥。"), true);
    b.disabled = true; say(t("正在连接……"));
    try {
      checkBase(p.custom ? c.base : p.base);
      if (!p.custom) c.base = "";
      // 有些自定义服务没有模型列表，这时用手填的模型名
      const models = await listModels(c).catch(err => { if (p.custom && c.model && ["bad_model", "upstream_error"].includes(err.code)) return []; throw err; });
      $("ai-models").innerHTML = models.map(m => `<option value="${esc(m)}">`).join("");
      if (!c.model) $("ai-model").value = c.model = models[0] || "";
      if (!c.model) return say(t("请填模型名称。"), true);
      if (models.length && !models.includes(c.model)) return say(t("这个服务里没有这个模型，请从列表里选。"), true);
      await connect(c)("只回复：好");
      store.save(c, $("ai-remember").checked); saved();
      say(t("连接成功，正在使用 {0}。想换模型，改好后再点一次“连接”。", c.model));
    } catch (err) { say(WHY[err.code] ? t(WHY[err.code]) : t("没有连接成功，请再试一次。") + (err.message ? " (" + String(err.message).slice(0, 120) + ")" : ""), true); }
    finally { b.disabled = false; }
  });

  // 装到手机或电脑：只有放在自己的网站上时才需要
  if (!inClaude && location.protocol.startsWith("http")) {
    document.head.insertAdjacentHTML("beforeend", '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icons/icon-192.png">');
    navigator.serviceWorker?.register("sw.js").catch(() => {});
  }

  const hot = window.claude?.hot;
  const start = async d => {
    Object.assign(typed, d?.typed);
    if (d?.talk?.items) { talk = d.talk; for (const it of talk.items) if (it.state === "busy") { it.state = "stopped"; it.note = "页面更新了，请再问一次。"; } }
    if (isEn()) await window.LANG.load();
    repaint();
  };
  hot?.snapshot?.(() => ({ typed, talk }));
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
