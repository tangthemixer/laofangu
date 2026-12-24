{
  const { searchRecipes, askSkills, videoUrl, channelSearch } = window.LFG;
  const $ = id => document.getElementById(id);
  const { esc } = window.ASK;
  const VIEWS = {
    recipes: { label: "想做什么菜？中文、英文都可以搜", hint: "例如：鸡、牛肉、chicken", go: "搜索", chips: ["鸡", "牛肉", "鱼", "豆腐", "鸡蛋", "主食", "chicken"] },
ask: { label: "做饭的事，随便问", hint: "例如：家里只有鸡蛋和西红柿，做什么？", go: "提问", chips: ["为什么我炒的肉总是很柴？", "冰箱里有土豆和牛肉，能做什么？", "第一次做红烧肉，怎么做？", "How do I make tofu taste good?"] },
  };
  const typed = { recipes: "", ask: "" };
  let view = "ask";

  const icon = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="var(--red)"/><path d="M10 7.5v11l9-5.5z" fill="var(--tri,#fff)"/></svg>';
  const link = (href, text) => `<a class="video" href="${esc(href)}" target="_blank" rel="noopener">${icon}<span>${esc(text)}</span></a>`;
  const videos = x => x.videos.map(v => link(videoUrl(v), v[1])).join("");
  const list = (tag, a) => `<${tag}>${a.map(i => `<li>${esc(i)}</li>`).join("")}</${tag}>`;

  const recipeCard = r => `<article><h2>${esc(r.name)}</h2><p class="en" lang="en">${esc(r.en)}</p><p class="note">${esc(r.note)}</p><p class="tags">${r.tags.map(esc).join("、")}</p>${videos(r)}${
    r.ingredients || r.steps ? `<details><summary>用料和步骤</summary>${r.ingredients ? list("ul", r.ingredients) : ""}${r.steps ? list("ol", r.steps) : ""}</details>` : ""}</article>`;
  const skillCard = (s, cls = "") => `<article class="${cls}"><h2>${esc(s.q)}</h2><p class="note">${esc(s.a)}</p>${videos(s)}</article>`;
  const grid = html => `<div class="grid">${html}</div>`;
  const onChannel = q => link(channelSearch(q), `去老饭骨频道搜索“${q}”`);

  function render() {
    if (view === "ask") return renderTalk();
    const q = typed.recipes.trim(), found = searchRecipes(window.RECIPES, q);
    $("count").textContent = !q ? `共 ${found.length} 道菜` : found.length ? `“${q}”找到 ${found.length} 道菜` : `还没有收录“${q}”`;
    $("results").innerHTML = found.length ? grid(found.map(recipeCard).join("")) : `<div class="empty"><p>换一个食材试试，或者直接去频道里找。</p>${onChannel(q)}</div>`;
  }

  // ---------- 智能问答 ----------
  // talk.items：[{q, text, state: "busy" | "done" | "stopped" | "plain", note}]；turns：发给 AI 的对话；sources：来源表
  const { buildIndex, retrieve, keywordPrompt, RULES, addSources, questionTurn, cited, renderAnswer } = window.ASK;
  const empty = () => ({ items: [], turns: [], sources: [] });
  let talk = empty(), ctl = null, index = null;
  const ready = window.claude?.use ? window.claude.use("sample").catch(() => null) : Promise.resolve(null);

  const WHY = {
    rate_limited: "现在问得太多了，或者你的 Claude 用量到上限了，过一会儿再试。",
    session_expired: "登录过期了，请重新登录 Claude 再问。",
    refused: "这个问题 AI 没法回答，换个做饭问题试试。",
    prompt_too_large: "这段对话太长了，请在最上面重新提问。",
  };
  const OFF = ["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"];

  function answerHtml(it) {
    const src = talk.sources, used = cited(it.text, src);
    let h = it.text ? renderAnswer(it.text, src) : "";
    if (it.state === "busy") h += `<p class="busy" role="status">${esc(it.note)}</p><button type="button" class="plain" data-stop>停止</button>`;
    else if (it.note) h += `<p class="notice">${esc(it.note)}</p>`;
    if (it.state === "plain") {
      const s = askSkills(window.SKILLS, it.q), r = searchRecipes(window.RECIPES, it.q);
      h += s.map(x => skillCard(x)).join("") || (r.length < window.RECIPES.length ? r.slice(0, 4).map(recipeCard).join("") : "");
      h += onChannel(it.q);
    } else if (it.state !== "busy" && used.length) {
      const seen = new Set();
      h += `<h3>去看视频</h3>` + used.map(n => {
        const v = src[n - 1].videos[0], url = videoUrl(v);
        if (seen.has(url)) return "";
        seen.add(url);
        const at = v[2] ? `（从 ${Math.floor(v[2] / 60)}:${String(Math.floor(v[2] % 60)).padStart(2, "0")} 开始）` : "";
        return link(url, `${n}. ${src[n - 1].title === v[1] ? "" : src[n - 1].title + " "}${v[1]}${at}`);
      }).join("");
    }
    return h;
  }

  function renderTalk() {
    if (!talk.items.length) {
      $("count").textContent = "常见的做饭技巧";
      $("results").innerHTML = grid(window.SKILLS.map(s => skillCard(s)).join(""));
      return;
    }
    $("count").textContent = "";
    $("results").innerHTML = talk.items.map((it, i) => `<section class="qa"><h2>${esc(it.q)}</h2><div id="a${i}">${answerHtml(it)}</div></section>`).join("") +
      `<form id="more"><label for="mq">继续追问</label><div class="field"><input id="mq" autocomplete="off" enterkeyhint="send" placeholder="例如：没有黄酒怎么办？"><button>追问</button></div></form>`;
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
    if (!fresh) $(at)?.parentElement.scrollIntoView({ block: "start" });

    const sample = await ready;
    if (c.signal.aborted) return finish("stopped", "已停止。");
    if (!sample) return finish("plain", "这里连不上 AI，先给你关键词搜索的结果。在 Claude 里打开这个网页就能用智能问答。");
    try {
      // 第一步：让 AI 把口语问题变成搜索词。失败也没关系，用原话搜。
      let terms = [];
      try {
        const k = await sample.json(keywordPrompt(q, earlier), { modelTier: "quick", signal: c.signal });
        if (Array.isArray(k)) terms = k.filter(x => typeof x === "string").slice(0, 8);
      } catch (e) { if (e.code === "cancelled" || OFF.includes(e.code) || WHY[e.code]) throw e; }
      // 第二步：找资料。第三步：根据资料回答。
      index ||= buildIndex(window.RECIPES, window.SKILLS, window.LIBRARY);
      const turn = { role: "user", content: questionTurn(q, addSources(mine.sources, retrieve(index, [q, ...terms]))) };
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

  function show() {
    view = location.hash === "#recipes" ? "recipes" : "ask";
    const v = VIEWS[view];
    for (const id in VIEWS) id === view ? $("tab-" + id).setAttribute("aria-current", "page") : $("tab-" + id).removeAttribute("aria-current");
    $("label").textContent = v.label; $("q").placeholder = v.hint; $("go").textContent = v.go; $("q").value = typed[view];
    $("chips").innerHTML = v.chips.map(c => `<button type="button">${esc(c)}</button>`).join("");
    render();
  }

  const submit = q => { typed[view] = q; if (view === "recipes") render(); else if (q.trim()) ask(q.trim(), true); };
  $("q").addEventListener("input", e => { typed[view] = e.target.value; if (view === "recipes") render(); });
  $("form").addEventListener("submit", e => { e.preventDefault(); submit($("q").value); $("q").blur(); });
  $("chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) submit($("q").value = b.textContent); });
  $("results").addEventListener("submit", e => { e.preventDefault(); const q = $("mq").value.trim(); if (q) ask(q, false); });
  // 回答在不断刷新，按下就停，不等松手
  for (const type of ["pointerdown", "click"]) $("results").addEventListener(type, e => { if (e.target.closest("[data-stop]")) ctl?.abort(); });
  addEventListener("hashchange", show);

  const hot = window.claude?.hot;
  const start = d => {
    Object.assign(typed, d?.typed);
    if (d?.talk?.items) { talk = d.talk; for (const it of talk.items) if (it.state === "busy") { it.state = "stopped"; it.note = "页面更新了，请再问一次。"; } }
    show();
  };
  hot?.snapshot?.(() => ({ typed, talk }));
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
