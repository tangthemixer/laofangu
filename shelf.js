// 首页的录像带架：每盘带子是一道菜，按视频日期排列，中间那盘正面朝外。
(function (root) {
  const D = 46, YEARS = [2019, 2027];
  // [底色, 字和图的颜色, 圆形的颜色]
  const SKINS = [["#e4dac4", "#2340a8", "#f4ecd9"], ["#211f1e", "#e8ddc6", "#a3261f"], ["#17503f", "#dfe9d3", "#6fa58c"], ["#8c1f22", "#f1dfc6", "#c9473d"], ["#1f43a0", "#efe6d2", "#7f9be0"], ["#ddd2bd", "#8c1f22", "#f2e8d4"], ["#33302d", "#e3c98f", "#6d6257"]];
  // 每个分类一张画，画布 200×200；S 是圆形的颜色，I 是图的颜色，B 是底色
  const G = '<path d="M14 172h172M30 182h140M52 192h96" stroke="I" stroke-width="3"/>';
  const ART = {
    鸡鸭鹅: '<path d="M44 116C24 98 20 62 42 36c0 20 6 32 18 40-4-18 0-32 10-42 0 28 10 46 30 48 16 1 24-14 26-32 2-16 10-26 22-26s20 9 20 22l14 8-15 6c0 38-14 74-52 84-32 8-58-2-71-28z" fill="I"/><path d="M130 28c-2-12 8-14 10-5 2-11 13-10 12 0 8-8 16 0 8 10z" fill="I"/><path d="M160 66c8 4 8 18 1 20-6-4-7-14-1-20z" fill="I"/><circle cx="152" cy="44" r="3.500" fill="B"/><path d="M62 104c16 16 42 16 56-4M70 118c12 8 28 8 38-2" stroke="B" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 144v28M112 142v30M92 172l-9 6M92 172l9 6M112 172l-9 6M112 172l9 6" stroke="I" stroke-width="5" stroke-linecap="round"/>',
    猪肉: '<path d="M38 110c0-32 30-48 64-48 14 0 24 2 34 6l14-16 6 22c10 6 15 14 17 24l13 2v20l-14 3c-5 10-14 16-24 19v28h-17v-22c-18 4-40 4-54 0v22H60v-27c-14-7-22-18-22-33z" fill="I"/><path d="M38 104c-14 2-20-8-14-15s13 2 6 7" stroke="I" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="154" cy="92" r="3.500" fill="B"/><path d="M178 104v8M136 72c0 9 5 14 12 15" stroke="B" stroke-width="3.500" stroke-linecap="round" fill="none"/>',
    牛羊肉: '<path d="M62 70C36 66 20 48 24 20c10 20 26 28 48 28h56c22 0 38-8 48-28 4 28-12 46-38 50l-2 12c12-4 24-2 32 6-8 10-22 14-34 10l-10 46c-4 16-12 24-24 24s-20-8-24-24L66 98c-12 4-26 0-34-10 8-8 20-10 32-6z" fill="I"/><path d="M80 142c10-8 30-8 40 0" stroke="B" stroke-width="4" fill="none"/><circle cx="80" cy="96" r="4.500" fill="B"/><circle cx="120" cy="96" r="4.500" fill="B"/><circle cx="91" cy="154" r="4" fill="B"/><circle cx="109" cy="154" r="4" fill="B"/><path d="M92 50l8 18 8-18z" fill="B"/>',
    鱼虾海鲜: '<path d="M34 128C40 78 84 40 146 48c10 2 18 6 24 12-4 6-10 10-16 12 2 48-46 76-88 66-8 10-20 16-36 16 6-8 8-16 4-26z" fill="I"/><path d="M96 48c4-14 16-22 32-22-2 10-4 16-4 22zM100 138c2 12 10 20 24 22-2-10-2-18 2-28z" fill="I"/><circle cx="146" cy="62" r="4.500" fill="B"/><path d="M128 56c-6 14-4 30 6 42M106 66c-8 12-8 30 0 44M84 80c-6 10-6 24 0 36" stroke="B" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 168c14-12 26-12 40 0s26 12 40 0 26-12 40 0 26 12 40 0 14-8 22-6M22 186c12-9 22-9 34 0s22 9 34 0 22-9 34 0 22 9 34 0" stroke="I" stroke-width="5" fill="none"/>',
    蛋和豆腐: '<circle cx="88" cy="106" r="66" fill="I"/><path d="M142 134l46 34-9 13-48-33z" fill="I"/><circle cx="88" cy="106" r="55" fill="none" stroke="B" stroke-width="3"/><path d="M52 104c-4-26 20-36 38-32 22-6 44 12 36 32 8 22-16 38-34 32-20 8-44-8-40-32z" fill="B"/><circle cx="90" cy="104" r="17" fill="S"/><path d="M80 99c2-5 6-7 10-7" stroke="B" stroke-width="4" stroke-linecap="round" fill="none"/>',
    蔬菜: '<path d="M100 74c38-8 62 14 58 44-3 26-26 42-44 50-4 8-8 14-14 22-6-8-10-14-14-22-18-8-41-24-44-50-4-30 20-52 58-44z" fill="I"/><path d="M96 78C84 58 60 56 48 32c22-4 38 6 46 22-2-18 0-34 10-46 10 14 12 30 6 46 10-16 26-24 46-18-12 22-36 24-48 42z" fill="I"/><path d="M62 112c14 5 26 5 34 2M106 136c10 2 22 0 32-5M74 142c6 3 12 4 18 3" stroke="B" stroke-width="4" stroke-linecap="round" fill="none"/>',
    主食: '<path d="M22 112h156c0 34-20 56-44 62v8H66v-8c-24-6-44-28-44-62z" fill="I"/><path d="M40 128h120" stroke="B" stroke-width="4"/><path d="M78 112V44M90 112V42M102 112V40M114 112V38M126 112V36" stroke="I" stroke-width="5" fill="none"/><path d="M52 50l132-24M54 62l132-14" stroke="I" stroke-width="6" stroke-linecap="round"/>',
    汤和酱: '<path d="M32 96h136c4 44-12 76-34 82H66c-22-6-38-38-34-82z" fill="I"/><path d="M12 104h22v14H18zM166 104h22l-6 14h-18zM40 88c6-20 32-28 60-28s54 8 60 28zM88 60c0-14 24-14 24 0z" fill="I"/><path d="M42 114h116" stroke="B" stroke-width="4"/><path d="M70 46c-10-12 8-18 0-32M100 40c-10-12 8-18 0-32M130 46c-10-12 8-18 0-32" stroke="I" stroke-width="5" fill="none" stroke-linecap="round"/>',
    点心甜品: '<path d="M100 38c10-9 20-6 26 4 12-3 20 4 21 15 12 3 17 13 13 24 9 8 9 19 0 27 4 11-1 21-13 24-1 11-9 18-21 15-6 10-16 13-26 4-10 9-20 6-26-4-12 3-20-4-21-15-12-3-17-13-13-24-9-8-9-19 0-27-4-11 1-21 13-24 1-11 9-18 21-15 6-10 16-13 26-4z" fill="I"/><circle cx="100" cy="95" r="42" fill="none" stroke="B" stroke-width="4"/><path d="M100 60c10 12 10 22 0 35-10-13-10-23 0-35zM100 130c10-12 10-22 0-35-10 13-10 23 0 35zM65 95c12-10 22-10 35 0-13 10-23 10-35 0zM135 95c-12-10-22-10-35 0 13 10 23 10 35 0z" fill="B"/>',
  };
  const esc = s => root.ASK.esc(s);
  const hash = s => [...s].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7);
  const skin = r => SKINS[hash(r.name) % SKINS.length];
  const art = (r, [b, i, s]) => `<svg viewBox="0 0 200 200" aria-hidden="true">${`<circle cx="100" cy="92" r="82" fill="S"/>${G}${ART[r.cat] || ART.主食}`.replace(/"([BIS])"/g, (_, k) => `"${{ B: b, I: i, S: s }[k]}"`)}</svg>`;
  const day = d => { const [y, m, n] = d.split("-").map(Number); return y + (m - 1) / 12 + (n - 1) / 372; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  function create({ stage, range, dot, onChange, onOpen, name, t, photo }) {
    let list = [], at = 0, W = 230, H = 344;
    const els = new Map();
    function tape(r) {
      const c = skin(r), e = document.createElement("div"), label = name(r), n = [...label].length, zh = /[\u3400-\u9fff]/.test(label);
      const pic = photo(r.versions[0].id);
      e.className = "tape" + (pic ? " pic" : "") + (zh ? "" : " en"); e.style.cssText = `--b:${c[0]};--i:${c[1]};--s:${c[2]}`;
      const big = zh ? (n > 8 ? .115 : n > 5 ? .135 : n > 4 ? .16 : .195) : n > 34 ? .08 : n > 22 ? .095 : n > 14 ? .11 : .13, thin = zh ? (n > 8 ? 17 : n > 5 ? 21 : 25) : n > 26 ? 13 : n > 18 ? 15 : 18;
      const spine = `<b style="font-size:${thin}px">${esc(label)}</b><i>${esc(t("菜谱"))}</i>`;
      e.innerHTML = `<div class="cover"><small>${esc(t("老味道"))} · ${esc(t(r.cat))}</small><strong style="font-size:calc(var(--w)*${big})">${esc(label)}</strong>${pic}${art(r, c)}<span>${r.versions[0].date.slice(0, 4)}</span><i>${esc(t("菜谱"))}</i></div><div class="spine l"><em></em>${spine}</div><div class="spine r"><em></em>${spine}</div>`;
      return e;
    }
    // 第 d 盘带子的位置：越远越小、越密
    function place(d) {
      const P = 1400, a = Math.abs(d), g = Math.sign(d);
      if (!d) return "translate3d(0,0,40px)";
      let x = W / 2 + 24 * (W / 230), s = 0.93;
      for (let k = 1; k <= a; k++) { const w = D * s * 1.42; x += k === a ? w / 2 : w; if (k < a) s *= 0.895; }
      return `translate3d(${(g * x / s).toFixed(1)}px,0,${(P - P / s).toFixed(1)}px) rotateY(${g < 0 ? 90 : -90}deg)`;
    }
    function draw() {
      const reach = stage.clientWidth < 700 ? 7 : 13, keep = new Set();
      for (let k = Math.max(0, at - reach); k <= Math.min(list.length - 1, at + reach); k++) {
        const r = list[k]; keep.add(r);
        let e = els.get(r);
        if (!e) { els.set(r, (e = tape(r))); e.style.transform = place((k < at ? -1 : 1) * (reach + 2)); e.style.opacity = 0; stage.append(e); void e.offsetWidth; }
        e.style.transform = place(k - at); e.style.opacity = 1; e.style.zIndex = 50 - Math.abs(k - at); e.classList.toggle("on", k === at); e.dataset.k = k;
      }
      for (const [r, e] of els) if (!keep.has(r)) { els.delete(r); e.style.opacity = 0; setTimeout(() => e.remove(), calm.matches ? 0 : 500); }
    }
    function go(k, quiet) {
      if (!list.length) return;
      at = Math.max(0, Math.min(list.length - 1, k)); draw();
      const t = day(list[at].versions[0].date);
      range.value = t; range.setAttribute("aria-valuetext", list[at].versions[0].date + " " + name(list[at]));
      dot.style.left = (t - YEARS[0]) / (YEARS[1] - YEARS[0]) * 100 + "%";
      onChange(list[at], at, list.length, quiet);
    }
    function size() { W = stage.clientWidth < 700 ? 176 : innerHeight < 840 ? 176 : 230; H = Math.round(W * 1.5); stage.style.setProperty("--w", W + "px"); stage.style.setProperty("--h", H + "px"); stage.style.setProperty("--d", D + "px"); draw(); }

    // 换一批带子；first 是要放在中间的那道菜
    function show(dishes, first) {
      const now = list[at];
      list = dishes.slice().sort((a, b) => a.versions[0].date.localeCompare(b.versions[0].date));
      stage.classList.toggle("none", !list.length);
      if (!list.length) { draw(); return onChange(null, 0, 0); }
      const want = list.indexOf(first || now); go(want < 0 ? list.length >> 1 : want, true);
    }

    let from = null;
    stage.addEventListener("pointerdown", e => { from = { x: e.clientX, y: e.clientY, at, moved: false }; });
    addEventListener("pointermove", e => {
      if (!from) return;
      const dx = e.clientX - from.x;
      if (!from.moved && Math.abs(dx) < 8) return;
      from.moved = true; const k = from.at - Math.round(dx / 48); if (k !== at) go(k);
    });
    addEventListener("pointerup", e => {
      const f = from; from = null;
      if (!f || f.moved) return;
      const t = document.elementFromPoint(e.clientX, e.clientY)?.closest(".tape");
      if (t && stage.contains(t)) +t.dataset.k === at ? onOpen(list[at]) : go(+t.dataset.k);
    });
    addEventListener("pointercancel", () => (from = null));
    let roll = 0;
    stage.addEventListener("wheel", e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); roll += e.deltaX; if (Math.abs(roll) > 40) { go(at + Math.sign(roll)); roll = 0; } }, { passive: false });
    stage.addEventListener("keydown", e => { const s = { ArrowLeft: -1, ArrowRight: 1, PageUp: -10, PageDown: 10 }[e.key]; if (s) { e.preventDefault(); go(at + s); } else if (e.key === "Enter" && list[at]) onOpen(list[at]); });
    range.min = YEARS[0]; range.max = YEARS[1]; range.step = "any";
    range.addEventListener("input", () => { let b = 0; list.forEach((r, k) => { if (Math.abs(day(r.versions[0].date) - range.value) < Math.abs(day(list[b].versions[0].date) - range.value)) b = k; }); go(b); });
    range.addEventListener("keydown", e => { const s = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (s) { e.preventDefault(); go(at + s); } });
    const ro = new ResizeObserver(size); ro.observe(stage); size();
    const refresh = () => { for (const e of els.values()) e.remove(); els.clear(); };
    return { show, refresh, step: n => go(at + n), current: () => list[at] };
  }
  root.SHELF = { create, YEARS };
})(this);
