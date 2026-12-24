{
  const { searchRecipes, askSkills, videoUrl, channelSearch } = window.LFG;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const VIEWS = {
    recipes: { label: "想做什么菜？中文、英文都可以搜", hint: "例如：鸡、牛肉、chicken", go: "搜索", chips: ["鸡", "牛肉", "鱼", "豆腐", "鸡蛋", "主食", "chicken"] },
    skills: { label: "做饭遇到什么问题？", hint: "例如：肉丝怎么炒才嫩？", go: "提问", chips: ["肉丝怎么炒才嫩？", "糖色怎么炒？", "羊肉怎么去膻味？", "青菜怎么炒才翠绿？"] },
  };
  const typed = { recipes: "", skills: "" };
  let view = "recipes";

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
    const q = typed[view].trim();
    if (view === "recipes") {
      const found = searchRecipes(window.RECIPES, q);
      $("count").textContent = !q ? `共 ${found.length} 道菜` : found.length ? `“${q}”找到 ${found.length} 道菜` : `还没有收录“${q}”`;
      $("results").innerHTML = found.length ? grid(found.map(recipeCard).join("")) : `<div class="empty"><p>换一个食材试试，或者直接去频道里找。</p>${onChannel(q)}</div>`;
      return;
    }
    if (!q) {
      $("count").textContent = `共 ${window.SKILLS.length} 个技巧`;
      $("results").innerHTML = grid(window.SKILLS.map(s => skillCard(s)).join(""));
      return;
    }
    const [best, ...rest] = askSkills(window.SKILLS, q);
    $("count").textContent = best ? `你问的是“${q}”` : `还没有收录“${q}”的答案`;
    $("results").innerHTML = best
      ? skillCard(best, "answer") + (rest.length ? `<h3>相关技巧</h3>${grid(rest.map(s => skillCard(s)).join(""))}` : "") + onChannel(q)
      : `<div class="empty"><p>换个说法试试，或者直接去频道里找。</p>${onChannel(q)}</div>`;
  }

  function show() {
    view = location.hash === "#skills" ? "skills" : "recipes";
    const v = VIEWS[view];
    for (const id in VIEWS) id === view ? $("tab-" + id).setAttribute("aria-current", "page") : $("tab-" + id).removeAttribute("aria-current");
    $("label").textContent = v.label; $("q").placeholder = v.hint; $("go").textContent = v.go; $("q").value = typed[view];
    $("chips").innerHTML = v.chips.map(c => `<button type="button">${esc(c)}</button>`).join("");
    render();
  }

  $("q").addEventListener("input", e => { typed[view] = e.target.value; if (view === "recipes" || !e.target.value) render(); });
  $("form").addEventListener("submit", e => { e.preventDefault(); typed[view] = $("q").value; render(); $("q").blur(); });
  $("chips").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { $("q").value = typed[view] = b.textContent; render(); } });
  addEventListener("hashchange", show);

  const hot = window.claude?.hot;
  const start = d => { Object.assign(typed, d?.typed); show(); };
  hot?.snapshot?.(() => ({ typed }));
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
