// 中英文切换。界面文字以中文为准，EN 里是对应的英文；菜谱的英文在 data/en.js，切到英文时才加载。
(function (root) {
  const EN = {
    // 页头和首页
    "老饭骨做饭技巧": "Lao Fan Gu Cooking", "老饭骨": "Lao Fan Gu", "做饭技巧": "Home cooking", "功能": "Main", "智能问答": "Ask AI", "全部菜谱": "All recipes", "连接我的 AI": "Connect my AI", "正在用你的 Claude": "Using your Claude", "AI：{0}": "AI: {0}",
    "菜谱录像带": "Recipe tapes", "录像带架，用左右方向键翻看，按回车看做法": "Shelf of recipe tapes. Use the left and right arrow keys to browse, Enter to open", "上一盘": "Previous tape", "下一盘": "Next tape", "看视频": "Watch video", "用料和做法": "Ingredients & steps", "按视频日期浏览": "Browse by video date",
    "没有找到带子": "No tapes found", "换个词试试": "Try another word", "{0} 个版本": "{0} versions", "老味道": "Home flavors", "菜谱": "Recipe", "放回架子": "Back to the shelf",
    // 提问和搜索
    "做饭的事，随便问": "Ask anything about cooking", "例如：肉丝怎么炒才嫩？": "e.g. How do I keep stir-fried pork tender?", "提问": "Ask", "想做什么菜？": "What do you want to cook?", "例如：鸡、牛肉、chicken": "e.g. chicken, beef, tofu", "搜索": "Search",
    "菜谱分类": "Recipe categories", "一共 {0} 道菜": "{0} recipes", "{0} {1} 道菜": "{0}: {1} recipes", "“{0}”找到 {1} 道菜": "{1} recipes for “{0}”", "还没有收录“{0}”": "Nothing for “{0}” yet", "换一个食材试试，或者直接去频道里找。": "Try another ingredient, or search the channel.", "再看 {0} 道（还有 {1} 道）": "Show {0} more ({1} left)", "去老饭骨频道搜索“{0}”": "Search the Lao Fan Gu channel for “{0}”",
    "用料": "Ingredients", "做法": "Steps", "要点": "Tips", "视频简介": "About the video", "另外 {0} 个版本": "{0} other versions", "这道菜的文字资料还不全，请看视频。": "The written recipe is incomplete. Please watch the video.", "常见的做饭技巧": "Common cooking questions",
    // 回答
    "正在找相关的视频资料……": "Finding related videos…", "正在整理回答……": "Working on the answer…", "正在写……": "Writing…", "停止": "Stop", "已停止。": "Stopped.", "复制给我的 AI": "Copy for my AI", "已复制，去粘贴给你的 AI": "Copied. Paste it into your AI", "浏览器不允许复制": "Your browser blocked copying", "去看视频": "Watch the videos", "（从 {0} 开始）": " (starts at {0})", "视频来源 {0}": "Video source {0}", "继续追问": "Ask a follow-up", "例如：没有黄酒怎么办？": "e.g. What if I don't have Shaoxing wine?", "追问": "Ask",
    "暂时连不上 Claude，先给你关键词搜索的结果。": "Can't reach Claude right now. Here are keyword results.", "还没有连接 AI，先给你关键词搜索的结果。": "No AI connected yet. Here are keyword results.", "没有获得使用 AI 的许可，先给你关键词搜索的结果。": "AI use wasn't allowed. Here are keyword results.", "回答太长被截断了，可以追问剩下的部分。": "The answer was cut short. Ask a follow-up for the rest.", "AI 回答中断了，请再问一次。": "The answer was interrupted. Please ask again.", "页面更新了，请再问一次。": "The page was updated. Please ask again.",
    "现在问得太多了，或者你的 Claude 用量到上限了，过一会儿再试。": "Too many questions, or your AI usage limit was reached. Try again later.", "登录过期了，请重新登录 Claude 再问。": "Your session expired. Sign in to Claude again.", "这个问题 AI 没法回答，换个做饭问题试试。": "The AI can't answer this. Try another cooking question.", "这段对话太长了，请在最上面重新提问。": "This conversation is too long. Start a new question above.", "密钥不对，或者没有权限。请在“AI 设置”里检查。": "The key is wrong or has no access. Check it in your AI settings.", "你的 AI 账户余额不足，充值后再试。": "Your AI account is out of credit.", "找不到这个模型，请在“AI 设置”里换一个。": "Model not found. Choose another in your AI settings.", "AI 服务的网址不对，请在“AI 设置”里检查。": "The service address is wrong. Check it in your AI settings.", "连不上 AI 服务。请检查网络；如果是自己填的网址，它可能不允许网页直接连接。": "Can't reach the AI service. Check your connection. A custom service may not allow direct connections from web pages.",
    // 设置
    "连接我的": "Connect my", "智能问答会用你自己的 AI 账户，费用由那个服务收取。": "Ask AI uses your own AI account. That service bills you for usage.", "用哪个 AI": "AI service", "接口网址": "API address", "API 密钥": "API key", "模型（不填就自动选）": "Model (leave empty to pick automatically)", "在这台设备上记住": "Remember on this device", "密钥只保存在这个浏览器里，只发给你选的 AI 服务。公用电脑请不要勾选“记住”。": "Your key stays in this browser and is sent only to the AI service you choose. Don't tick “Remember” on a shared computer.", "连接": "Connect", "关闭": "Close", "删除密钥": "Delete key", "去 {0} 创建密钥": "Create a key at {0}", "先在电脑上打开 Ollama，并允许网页访问（设置 OLLAMA_ORIGINS）。": "Start Ollama on your computer and allow web access (set OLLAMA_ORIGINS).", "填服务商给你的接口网址和密钥。": "Enter the API address and key from your provider.", "已删除密钥。": "Key deleted.", "请先填密钥。": "Enter your key first.", "正在连接……": "Connecting…", "请填模型名称。": "Enter a model name.", "这个服务里没有这个模型，请从列表里选。": "This service doesn't have that model. Pick one from the list.", "连接成功，正在使用 {0}。想换模型，改好后再点一次“连接”。": "Connected, using {0}. To switch models, change it and press Connect again.", "没有连接成功，请再试一次。": "Couldn't connect. Please try again.",
    "OpenRouter（一个密钥用多种 AI）": "OpenRouter (one key, many AIs)", "本机 Ollama（免费，不用密钥）": "Ollama on this computer (free, no key)", "其他（兼容 OpenAI 接口）": "Other (OpenAI-compatible)", "OpenAI（ChatGPT）": "OpenAI (ChatGPT)",
    // 页脚
    "个人整理的学习工具，不是老饭骨官方网站。智能问答由 AI 生成，可能出错，具体用量和步骤以视频为准。菜品照片来自老饭骨 YouTube 视频封面。": "A personal study tool, not the official Lao Fan Gu site. AI answers can be wrong; follow the videos for exact amounts and steps. English recipes are machine-translated. Dish photos are the YouTube covers of the Lao Fan Gu videos.", "老饭骨 YouTube 频道": "Lao Fan Gu on YouTube",
    // 分类和食材
    "鸡鸭鹅": "Poultry", "猪肉": "Pork", "牛羊肉": "Beef & lamb", "鱼虾海鲜": "Seafood", "蛋和豆腐": "Eggs & tofu", "蔬菜": "Vegetables", "主食": "Noodles, rice & buns", "汤和酱": "Soups & sauces", "点心甜品": "Sweets & snacks",
    "鸡肉": "chicken", "鸭肉": "duck", "鹅肉": "goose", "鸽子": "squab", "排骨": "ribs", "猪蹄": "pork trotters", "五花肉": "pork belly", "牛肉": "beef", "羊肉": "lamb", "虾": "shrimp", "蟹": "crab", "海参": "sea cucumber", "鲍鱼": "abalone", "甲鱼": "soft-shell turtle", "鱼": "fish", "海鲜": "seafood", "豆腐": "tofu", "鸡蛋": "eggs", "土豆": "potato", "茄子": "eggplant", "西红柿": "tomato", "白菜": "napa cabbage", "萝卜": "radish", "豆角": "green beans", "青菜": "greens", "瓜类": "squash & melon", "菌菇": "mushrooms", "笋": "bamboo shoots", "山药": "Chinese yam", "藕": "lotus root", "粉条": "glass noodles", "香椿": "toon shoots", "韭菜": "garlic chives", "面条": "noodles", "米饭": "rice", "面粉": "dough", "鸭血": "duck blood", "蜗牛": "snails", "玉米": "corn", "洋葱": "onion", "山楂": "hawthorn", "桃仁": "walnuts", "木瓜": "papaya", "蹄筋": "tendon",
  };
  let lang = "zh";
  try { lang = localStorage.getItem("lfg-lang") || (/^zh/i.test(navigator.language || "zh") ? "zh" : "en"); } catch {}
  const t = (s, ...a) => (lang === "en" && EN[s] !== undefined ? EN[s] : s).replace(/\{(\d)\}/g, (_, i) => a[i]);

  // 页面里写死的文字：第一次运行时记下中文原文，切换时替换
  const fixed = [];
  function collect() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const s = w.currentNode.nodeValue.trim(); if (EN[s] && w.currentNode.parentElement.tagName !== "SCRIPT") fixed.push([w.currentNode, null, s, w.currentNode.nodeValue]); }
    for (const e of document.querySelectorAll("[aria-label]")) { const s = e.getAttribute("aria-label"); if (EN[s]) fixed.push([e, "aria-label", s]); }
  }
  function paint() {
    if (!fixed.length) collect();
    for (const [n, attr, s, raw] of fixed) attr ? n.setAttribute(attr, t(s)) : (n.nodeValue = raw.replace(s, t(s)));
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN"; document.title = t("老饭骨做饭技巧");
  }
  // 菜谱的英文内容，只在需要时加载一次
  let loading = null;
  const load = () => root.EN_DATA ? Promise.resolve() : (loading ||= new Promise(ok => { const s = document.createElement("script"); s.src = "data/en.js"; s.onload = s.onerror = ok; document.head.append(s); }));
  async function set(l) { lang = l; try { localStorage.setItem("lfg-lang", l); } catch {} if (l === "en") await load(); }
  root.LANG = { EN, t, paint, set, load, get now() { return lang; } };
})(this);
