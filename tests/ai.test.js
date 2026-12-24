// 用本机的假服务器检查三种接口：发出去的内容、逐字返回、出错、停止
const test = require("node:test"), assert = require("node:assert"), http = require("node:http");
const { connect, listModels, checkBase } = require("../ai.js");
let last, base, mode = "ok";
const sse = {
  "/v1/messages": ['{"type":"content_block_delta","delta":{"type":"thinking_delta","thinking":"x"}}', '{"type":"content_block_delta","delta":{"type":"text_delta","text":"上浆"}}', '{"type":"content_block_delta","delta":{"type":"text_delta","text":"就嫩"}}', '{"type":"message_delta","delta":{"stop_reason":"end_turn"}}'],
  "/v1/chat/completions": ['{"choices":[{"delta":{"content":"上浆"}}]}', '{"choices":[{"delta":{"content":"就嫩"},"finish_reason":"length"}]}', '[DONE]'],
  "/v1/models/m:streamGenerateContent": ['{"candidates":[{"content":{"parts":[{"text":"想","thought":true},{"text":"上浆"}]}}]}', '{"candidates":[{"content":{"parts":[{"text":"就嫩"}]},"finishReason":"STOP"}]}'],
};
const srv = http.createServer((q, s) => {
  let b = ""; q.on("data", d => b += d).on("end", async () => {
    const path = q.url.split("?")[0]; last = { path, headers: q.headers, body: b && JSON.parse(b) };
    if (mode === "401") { s.writeHead(401); return s.end('{"error":{"message":"bad"}}'); }
    if (path === "/v1/models") return s.end(JSON.stringify({ data: [{ id: "old", created: 1 }, { id: "new", created: 2 }], models: [{ name: "models/gemini-a", supportedGenerationMethods: ["generateContent"] }, { name: "models/gemini-embed", supportedGenerationMethods: ["embedContent"] }] }));
    if (mode === "json") return s.end('data: {"choices":[{"delta":{"content":"好的：[\\"上浆\\",\\"嫩\\"]"}}]}\n\n');
    if (mode === "hang") { s.write('data: {"choices":[{"delta":{"content":"上"}}]}\n\n'); return; }
    const all = Buffer.from(sse[path].map(d => `data: ${d}\r\n\r\n`).join(""));
    for (let i = 0; i < all.length; i += 7) { s.write(all.subarray(i, i + 7)); await new Promise(r => setImmediate(r)); }  // 故意把汉字切断
    s.end();
  });
});
test.before(() => new Promise(r => srv.listen(0, "127.0.0.1", () => { base = `http://127.0.0.1:${srv.address().port}/v1`; r(); })));
test.after(() => { srv.closeAllConnections(); srv.close(); });
const turns = [{ role: "user", content: "规则" }, { role: "user", content: "问题" }, { role: "assistant", content: "答" }, { role: "user", content: "追问" }];

for (const [provider, check] of Object.entries({
  claude: () => { assert.equal(last.headers["x-api-key"], "k"); assert.equal(last.headers["anthropic-dangerous-direct-browser-access"], "true"); assert.ok(last.body.max_tokens); },
  openai: () => assert.equal(last.headers.authorization, "Bearer k"),
  gemini: () => { assert.equal(last.headers["x-goog-api-key"], "k"); assert.deepEqual(last.body.contents.map(c => c.role), ["user", "model", "user"]); },
})) test(provider + " 能逐字回答", async () => {
  mode = "ok"; const seen = [];
  const r = await connect({ provider, base, key: "k", model: "m" })(turns, { onText: u => seen.push(u.text) });
  assert.equal(r.text, "上浆就嫩"); assert.deepEqual(seen, ["上浆", "上浆就嫩"]); assert.equal(r.truncated, provider === "openai"); check();
  if (last.body.messages) assert.deepEqual(last.body.messages[0], { role: "user", content: "规则\n\n问题" });
});
test("搜索词、模型列表、密钥错误、停止", async () => {
  const c = { provider: "custom", base, key: "k", model: "m" };
  mode = "json"; assert.deepEqual(await connect(c).json("x"), ["上浆", "嫩"]);
  mode = "ok"; assert.deepEqual(await listModels(c), ["new", "old"]); assert.deepEqual(await listModels({ ...c, provider: "gemini" }), ["gemini-a"]);
  mode = "401"; await assert.rejects(connect(c)("x"), { code: "bad_key" });
  mode = "hang"; const a = new AbortController(); await assert.rejects(connect(c)("x", { signal: a.signal, onText: () => a.abort() }), { code: "cancelled", text: "上" });
  await assert.rejects(connect({ ...c, base: "http://127.0.0.1:1/v1" })("x"), { code: "network" });
});
test("不把密钥发到不加密的网址", () => {
  assert.throws(() => checkBase("http://example.com/v1"), { code: "bad_url" }); assert.throws(() => checkBase("abc"), { code: "bad_url" });
  assert.equal(checkBase("https://a.com/v1/"), "https://a.com/v1"); assert.equal(checkBase("http://localhost:11434/v1"), "http://localhost:11434/v1");
});
