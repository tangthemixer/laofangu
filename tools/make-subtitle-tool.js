// 按“附录 D”生成 tools/get-subtitles.bat：在 Windows 电脑上双击，用免费开源的 yt-dlp 取字幕
const fs = require("node:fs"), path = require("node:path"), { parse } = require("./dishes.js");
const V = parse(fs.readFileSync(path.join(__dirname, "../videos/老饭骨_全集.md"), "utf8")).filter(v => /字幕未取得/.test(v.source));
const first = V.filter(v => v.items.some(i => i.level !== "完整")), rest = V.filter(v => !first.includes(v));
const lines = [
  "@echo off", "setlocal", 'cd /d "%~dp0"',
  "echo LaoFanGu subtitle downloader. Only subtitles are saved, no videos.",
  `echo ${V.length} videos, slow on purpose: about 1 to 2 hours. You can close this window and run it again later.`, "echo.",
  "if not exist yt-dlp.exe (", "  echo Downloading yt-dlp from its official GitHub page...",
  "  curl.exe -L --fail -o yt-dlp.exe https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe",
  "  if errorlevel 1 (", "    if exist yt-dlp.exe del yt-dlp.exe", "    echo Download failed. Check your internet connection and try again.", "    pause", "    exit /b 1", "  )", ")",
  "if not exist subtitles mkdir subtitles", "if exist list.txt del list.txt",
  ...[...first, ...rest].map(v => `>>list.txt echo https://www.youtube.com/watch?v=${v.id}`),
  'yt-dlp.exe --ignore-config -a list.txt --skip-download --write-subs --write-auto-subs --sub-langs="zh-Hans,zh-Hant,zh,zh-CN,zh-TW" --sub-format vtt --no-overwrites --ignore-errors --ignore-no-formats-error --sleep-requests 2 --sleep-subtitles 15 --windows-filenames -o "subtitles/%%(title).60B [%%(id)s].%%(ext)s"',
  "echo.", "if exist subtitles.zip del subtitles.zip",
  "dir /b subtitles\\*.vtt >nul 2>nul", "if errorlevel 1 (", "  echo No subtitles were saved. Please take a screenshot of this window and send it to Claude.", "  pause", "  exit /b 1", ")",
  "powershell -NoProfile -Command \"Compress-Archive -Path 'subtitles\\*' -DestinationPath 'subtitles.zip'\"",
  "echo Done. Please send subtitles.zip to Claude.", "pause",
];
fs.writeFileSync(path.join(__dirname, "get-subtitles.bat"), lines.join("\r\n") + "\r\n");
console.log(`优先 ${first.length} 个，其余 ${rest.length} 个`);
