// 连接用户自己的 AI。密钥只存在用户自己的浏览器里，只发给用户选的那个服务。
// 每种连接都变成同一个函数：ask(对话, {signal, onText}) → {text, truncated}；出错时抛出 {code, message, text}
(function (root) {
  const PROVIDERS = {
    claude: { name: "Claude", kind: "anthropic", base: "https://api.anthropic.com/v1", keyUrl: "https://platform.claude.com/settings/keys", prefer: ["claude-opus-5-6"] },
    openai: { name: "OpenAI（ChatGPT）", kind: "openai", base: "https://api.openai.com/v1", keyUrl: "https://platform.openai.com/api-keys", keep: /^(gpt|o\d|chatgpt)/, drop: /audio|image|realtime|transcribe|tts|search|embed|instruct|codex/ },
    gemini: { name: "Google Gemini", kind: "gemini", base: "https://generativelanguage.googleapis.com/v1beta", keyUrl: "https://aistudio.google.com/apikey", keep: /^gemini/, drop: /image|tts|audio|live|embed/ },
    deepseek: { name: "DeepSeek", kind: "openai", base: "https://api.deepseek.com", keyUrl: "https://platform.deepseek.com/api_keys" },
    openrouter: { name: "OpenRouter（一个密钥用多种 AI）", kind: "openai", base: "https://openrouter.ai/api/v1", keyUrl: "https://openrouter.ai/keys" },
    ollama: { name: "本机 Ollama（免费，不用密钥）", kind: "openai", base: "http://localhost:11434/v1", noKey: true },
    custom: { name: "其他（兼容 OpenAI 接口）", kind: "openai", base: "", custom: true },
  };
  const fail = (code, message, text) => ({ code, message, ...(text ? { text } : {}) });

  // 只允许 https；本机地址可以用 http，避免密钥明文发出去
  function checkBase(url) {
    let u; try { u = new URL(url); } catch { throw fail("bad_url", "网址格式不对"); }
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
    if (u.protocol !== "https:" && !(u.protocol === "http:" && local)) throw fail("bad_url", "网址要以 https:// 开头");
    return u.href.replace(/\/+$/, "");
  }

  function headers(kind, key) {
    const h = { "content-type": "application/json" };
    if (kind === "anthropic") Object.assign(h, { "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-dangerous-direct-browser-access": "true" });
    else if (kind === "gemini") h["x-goog-api-key"] = key;
    else if (key) h.authorization = "Bearer " + key;
    return h;
  }

  async function call(url, init) {
    let r;
    try { r = await fetch(url, init); }
    catch (e) { throw init.signal?.aborted ? fail("cancelled", "") : fail("network", String(e)); }
    if (r.ok) return r;
    const body = (await r.text().catch(() => "")).slice(0, 2000);
    let msg = ""; try { const j = JSON.parse(body); msg = (Array.isArray(j) ? j[0] : j).error?.message || ""; } catch {}
    const badKey = r.status === 401 || r.status === 403 || (r.status === 400 && /api key/i.test(msg));
    throw fail(badKey ? "bad_key" : r.status === 402 ? "no_credit" : r.status === 404 ? "bad_model" : r.status === 429 ? "rate_limited" : r.status === 413 ? "prompt_too_large" : "upstream_error", msg);
  }

  const resolve = c => { const p = PROVIDERS[c.provider] || PROVIDERS.custom; return { ...p, base: checkBase(p.custom || c.base ? c.base : p.base) }; };

  // 读取可用的模型，同时检查密钥对不对
  async function listModels(c, signal) {
    const p = resolve(c);
    const r = await call(p.base + "/models" + (p.kind === "anthropic" ? "?limit=100" : p.kind === "gemini" ? "?pageSize=200" : ""), { headers: headers(p.kind, c.key), signal });
    const j = await r.json().catch(() => ({}));
    let m = p.kind === "gemini"
      ? (j.models || []).filter(x => x.supportedGenerationMethods?.includes("generateContent")).map(x => x.name.replace(/^models\//, ""))
      : (j.data || []).slice().sort((a, b) => (b.created || 0) - (a.created || 0)).map(x => x.id);
    if (p.keep) m = m.filter(x => p.keep.test(x));
    if (p.drop) m = m.filter(x => !p.drop.test(x));
    const top = (p.prefer || []).filter(x => m.includes(x));
    return [...top, ...m.filter(x => !top.includes(x))];
  }

  const wire = {
    anthropic: {
      url: (b) => b + "/messages",
      body: (m, turns) => ({ model: m, max_tokens: 16000, stream: true, messages: turns }),
      read: d => ({ add: d.type === "content_block_delta" && d.delta.type === "text_delta" ? d.delta.text : "", stop: d.type === "message_delta" ? d.delta.stop_reason : null, error: d.type === "error" ? d.error : null }),
    },
    openai: {
      url: (b) => b + "/chat/completions",
      body: (m, turns) => ({ model: m, stream: true, messages: turns }),
      read: d => ({ add: d.choices?.[0]?.delta?.content || "", stop: d.choices?.[0]?.finish_reason, error: d.error }),
    },
    gemini: {
      url: (b, m) => `${b}/models/${encodeURIComponent(m)}:streamGenerateContent?alt=sse`,
      body: (m, turns) => ({ contents: turns.map(t => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.content }] })) }),
      read: d => ({ add: (d.candidates?.[0]?.content?.parts || []).filter(x => !x.thought).map(x => x.text || "").join(""), stop: d.promptFeedback?.blockReason ? "SAFETY" : d.candidates?.[0]?.finishReason, error: d.error }),
    },
  };
  // 相邻的同一方发言合并，有些服务不接受连续两条 user
  const merge = turns => turns.reduce((a, t) => { const l = a[a.length - 1]; if (l?.role === t.role) l.content += "\n\n" + t.content; else a.push({ ...t }); return a; }, []);

  function connect(c) {
    const p = resolve(c), w = wire[p.kind];
    async function ask(input, { signal, onText } = {}) {
      const turns = merge(typeof input === "string" ? [{ role: "user", content: input }] : input);
      const r = await call(w.url(p.base, c.model), { method: "POST", headers: headers(p.kind, c.key), body: JSON.stringify(w.body(c.model, turns)), signal });
      let text = "", stop = null, buf = "";
      const line = l => {
        if (!l.startsWith("data:")) return;
        const s = l.slice(5).trim(); if (!s || s === "[DONE]") return;
        const x = w.read(JSON.parse(s));
        if (x.error) throw fail("upstream_error", x.error.message || "", text);
        if (x.stop) stop = x.stop;
        if (x.add) { text += x.add; onText?.({ text, delta: x.add }); }
      };
      try {
        const reader = r.body.getReader(), dec = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          buf += done ? dec.decode() : dec.decode(value, { stream: true });
          const parts = buf.split(/\r?\n/); buf = done ? "" : parts.pop();
          parts.forEach(line);
          if (done) break;
        }
      } catch (e) { throw e.code && typeof e.code === "string" ? e : fail(signal?.aborted ? "cancelled" : "upstream_error", String(e), text); }
      if (["refusal", "content_filter", "SAFETY", "PROHIBITED_CONTENT", "BLOCKLIST"].includes(stop)) throw fail("refused", "");
      if (!text.trim()) throw fail("empty_completion", "");
      return { text, truncated: ["max_tokens", "length", "MAX_TOKENS"].includes(stop) };
    }
    ask.json = async (input, o) => {
      const { text } = await ask(input, { signal: o?.signal });
      try { return JSON.parse(text.match(/\[[\s\S]*\]|\{[\s\S]*\}/)[0]); } catch { throw fail("invalid_json", "", text); }
    };
    return ask;
  }

  // 设置存在这台设备的浏览器里；不勾选“记住”就只在这次打开时有效
  const KEY = "lfg-ai";
  let session = null;
  const store = {
    load() { if (session) return session; try { const c = JSON.parse(localStorage.getItem(KEY)); return c && PROVIDERS[c.provider] && c.model ? c : null; } catch { return null; } },
    save(c, remember) { session = c; try { remember ? localStorage.setItem(KEY, JSON.stringify(c)) : localStorage.removeItem(KEY); } catch {} },
    clear() { session = null; try { localStorage.removeItem(KEY); } catch {} },
  };
  const api = { PROVIDERS, checkBase, listModels, connect, store };
  if (typeof module !== "undefined") module.exports = api; else root.AI = api;
})(this);
