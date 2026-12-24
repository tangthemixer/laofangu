# Lao Fan Gu Cooking · 老饭骨做饭技巧

**[Open the website · 打开网站](https://tangthemixer.github.io/laofangu/)** &nbsp;|&nbsp; [English](#english) &nbsp;|&nbsp; [中文](#中文)

## English

An unofficial, bilingual search engine for the cooking videos of [老饭骨 (Lao Fan Gu)](https://www.youtube.com/@LaoFanGu): 953 dishes from more than 1,000 YouTube videos, organized so you can find them.

Ordinary keyword search needs the right word. Here you can describe the problem your own way, such as "why is my stir-fried meat always dry?", and get an answer about velveting and oil temperature, with links to the videos it came from.

### What you can do

- **Search recipes** by dish or ingredient, in English or Chinese. Free, no API key needed.
- **Ask questions in plain language** about ingredients, methods and techniques. This smart Q&A needs access to an LLM API.

### Smart Q&A needs your own LLM API key

Click **Connect my AI** and enter a key for Claude, OpenAI, Gemini, DeepSeek, OpenRouter or any OpenAI-compatible service. You can also run a local model with Ollama, which needs no key. Your provider bills you for usage. The key stays in your browser and is sent only to the service you choose.

No key? Ask your question, click **Copy for my AI**, and paste the result into any AI chat.

### How it works: retrieval, not an agent

This is a small [retrieval-augmented generation (RAG)](https://en.wikipedia.org/wiki/Retrieval-augmented_generation) project. Each question takes three fixed steps:

1. **Understand:** the LLM turns a vague question into search terms ("meat is dry" → velveting, oil temperature).
2. **Retrieve:** the page searches its own recipe library and picks the most relevant passages, 14 at most. This step runs in your browser and uses no tokens.
3. **Answer:** the LLM writes an answer from those passages and cites the videos. Anything that comes from the model's general knowledge goes in a separate section.

**Why not an AI agent?** An agent decides its own next steps and may call the model many times. That helps with open-ended tasks, but this one is always the same: search, then answer. Direct API calls keep it to two model calls per question, so it uses fewer tokens, responds faster, and is easier to build and maintain. An agent could make sense later if the project needs multi-step tasks, such as planning a week of meals.

### Credits

All recipes, cooking techniques, videos and dish photos are the work of 老饭骨. This project only organizes them and makes them easier to search. It is a personal study tool and is not affiliated with or endorsed by 老饭骨.

The recipe text was compiled from video descriptions and subtitles, and the English version is machine-translated. Some entries are incomplete, and AI answers can be wrong. Follow the original videos for exact amounts and steps.

## 中文

一个非官方的中英双语搜索引擎，专门用来查[老饭骨](https://www.youtube.com/@LaoFanGu)的做菜视频：从 1000 多个 YouTube 视频里整理出 953 道菜，方便查找。

普通的关键词搜索，要输对词才找得到。这里可以用自己的话描述问题，比如“为什么我炒的肉总是很柴？”，它会告诉你怎么上浆、油温多高，并附上出处视频。

### 能做什么

- **搜菜谱**：按菜名或食材搜，中英文都行。免费，不需要 API 密钥。
- **用大白话提问**：问用料、做法和技巧。这个智能问答功能需要接入大语言模型（LLM）的 API。

### 智能问答需要你自己的 LLM API 密钥

点“连接我的 AI”，填 Claude、OpenAI、Gemini、DeepSeek、OpenRouter 或任何兼容 OpenAI 接口的服务的密钥。也可以用 Ollama 在自己电脑上运行模型，不需要密钥。费用由你选的服务收取。密钥只保存在你的浏览器里，只发给你选的服务。

没有密钥？提问后点“复制给我的 AI”，粘贴到任何聊天 AI 里就行。

### 工作原理：检索，不是智能体

这是一个小型的[检索增强生成（RAG）](https://zh.wikipedia.org/wiki/检索增强生成)项目。每个问题都走固定的三步：

1. **理解**：大模型把模糊的问题变成搜索词（“肉很柴” → “上浆”“油温”）。
2. **检索**：网页在自己的菜谱库里找出最相关的内容，最多 14 段。这一步在你的浏览器里完成，不消耗 token。
3. **回答**：大模型根据这些内容写出回答，并标明来自哪个视频。来自模型自身常识的内容会单独列出。

**为什么不用智能体（Agent）？** 智能体会自己决定下一步做什么，可能反复调用模型，适合没有固定流程的任务。而这里的流程始终一样：先搜索，再回答。直接调用 API，每个问题只需要调用两次模型，消耗的 token 更少，回答更快，也更容易开发和维护。以后如果要做多步骤的任务，比如安排一周的菜单，再考虑智能体。

### 内容来源

所有菜谱、烹饪技巧、视频和菜品照片都是老饭骨的作品。本项目只做整理，让它们更容易搜索。这是个人学习工具，与老饭骨没有关联，也未获其官方认可。

菜谱文字根据视频简介和字幕整理，英文版是机器翻译。部分菜谱还不完整，AI 的回答也可能出错，具体用量和步骤请以原视频为准。

## 安装

这是一个纯静态网页，不需要服务器程序。把整个文件夹放到任何支持 https 的网站空间（例如 GitHub Pages），用手机或电脑打开后，在浏览器菜单里选“安装”或“添加到主屏幕”。装好后断网也能搜菜谱。直接双击 `index.html` 也能用，只是不能“安装”。

## 怎么加内容

| 想加什么 | 放在哪里 |
| --- | --- |
| 菜谱 | `videos/老饭骨_全集.md`，改好后运行 `npm run build` |
| 视频字幕 | `videos/`，格式见 [videos/README.md](videos/README.md)，放好后运行 `npm run build` |
| 英文菜名 | `data/english.json`，改好后运行 `npm run build` |
| 英文做法 | `data/en.js`（机器翻译，键是“视频编号\|菜名”） |
| 界面文字的英文 | `lang.js` |
| 技巧 | `data/skills.js` |

也可以直接把资料发给 Claude，让它来加。

## 照片

菜品照片直接引用 YouTube 上对应视频的封面图，没有存进仓库。断网或在 Claude 里打开时，会改用手绘封面。

## 开发

`npm install` 安装工具，`npm test` 检查功能，`npm run build` 重新生成视频资料库。

