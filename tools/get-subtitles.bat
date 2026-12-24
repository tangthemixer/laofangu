@echo off
setlocal
cd /d "%~dp0"
echo LaoFanGu subtitle downloader. Only subtitles are saved, no videos.
echo 168 videos, slow on purpose: about 1 to 2 hours. You can close this window and run it again later.
echo.
if not exist yt-dlp.exe (
  echo Downloading yt-dlp from its official GitHub page...
  curl.exe -L --fail -o yt-dlp.exe https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe
  if errorlevel 1 (
    if exist yt-dlp.exe del yt-dlp.exe
    echo Download failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
if not exist subtitles mkdir subtitles
if exist list.txt del list.txt
>>list.txt echo https://www.youtube.com/watch?v=u5Ddvkq8qxM
>>list.txt echo https://www.youtube.com/watch?v=C6E0p0cF5NI
>>list.txt echo https://www.youtube.com/watch?v=FKgw_M7ayQ4
>>list.txt echo https://www.youtube.com/watch?v=lZlxOoIpm1Q
>>list.txt echo https://www.youtube.com/watch?v=mYhbY1UQ-Zw
>>list.txt echo https://www.youtube.com/watch?v=Pn0PyUe5tx8
>>list.txt echo https://www.youtube.com/watch?v=7GGLE9yHHzA
>>list.txt echo https://www.youtube.com/watch?v=jTImkHK-l3I
>>list.txt echo https://www.youtube.com/watch?v=QHQB-GNjcLA
>>list.txt echo https://www.youtube.com/watch?v=B7mGZeQwNHo
>>list.txt echo https://www.youtube.com/watch?v=CZjyHCgLQco
>>list.txt echo https://www.youtube.com/watch?v=Q24pqe4X5L4
>>list.txt echo https://www.youtube.com/watch?v=xbNYZ8gWWco
>>list.txt echo https://www.youtube.com/watch?v=yqwE6zO-hUA
>>list.txt echo https://www.youtube.com/watch?v=PeIY_FTyhIA
>>list.txt echo https://www.youtube.com/watch?v=kBKnBO5DUU8
>>list.txt echo https://www.youtube.com/watch?v=CQLXxubpG6E
>>list.txt echo https://www.youtube.com/watch?v=yd8VrRXh8EQ
>>list.txt echo https://www.youtube.com/watch?v=HS8F42VH-ls
>>list.txt echo https://www.youtube.com/watch?v=VReHIHL4rj4
>>list.txt echo https://www.youtube.com/watch?v=NmG6KB5NQ4o
>>list.txt echo https://www.youtube.com/watch?v=OzOG0MFRo4E
>>list.txt echo https://www.youtube.com/watch?v=mysEwCOC5X4
>>list.txt echo https://www.youtube.com/watch?v=CwM_CO_l8Ls
>>list.txt echo https://www.youtube.com/watch?v=tb0h3GJ4ciY
>>list.txt echo https://www.youtube.com/watch?v=UvDvRipKsNA
>>list.txt echo https://www.youtube.com/watch?v=Dal0VbnlPDM
>>list.txt echo https://www.youtube.com/watch?v=N2CtbhIhn_s
>>list.txt echo https://www.youtube.com/watch?v=9EEI9DWwlqs
>>list.txt echo https://www.youtube.com/watch?v=UvNSfrE3LbM
>>list.txt echo https://www.youtube.com/watch?v=CvU8cmkxOUA
>>list.txt echo https://www.youtube.com/watch?v=ReVmNjJTT9U
>>list.txt echo https://www.youtube.com/watch?v=085dZmraG4M
>>list.txt echo https://www.youtube.com/watch?v=6H-2KjVMW9k
>>list.txt echo https://www.youtube.com/watch?v=wnOCSeWBBGo
>>list.txt echo https://www.youtube.com/watch?v=8kBl5KVoDYw
>>list.txt echo https://www.youtube.com/watch?v=WeZDxAtxixA
>>list.txt echo https://www.youtube.com/watch?v=SVCxFu7ID1g
>>list.txt echo https://www.youtube.com/watch?v=D6XF8uxwwJg
>>list.txt echo https://www.youtube.com/watch?v=sF7-Gj08AB4
>>list.txt echo https://www.youtube.com/watch?v=fG9boBo9OQg
>>list.txt echo https://www.youtube.com/watch?v=elLmU66TU-A
>>list.txt echo https://www.youtube.com/watch?v=ccHSTTEaqoM
>>list.txt echo https://www.youtube.com/watch?v=fUZ3AynK0Wg
>>list.txt echo https://www.youtube.com/watch?v=OHAE8fGxonQ
>>list.txt echo https://www.youtube.com/watch?v=Rev4LJsvpfo
>>list.txt echo https://www.youtube.com/watch?v=9jGg8lsGlfY
>>list.txt echo https://www.youtube.com/watch?v=8-p6cq6s8Ts
>>list.txt echo https://www.youtube.com/watch?v=uomoUkMCGQQ
>>list.txt echo https://www.youtube.com/watch?v=S169ctV_Dvc
>>list.txt echo https://www.youtube.com/watch?v=pF0W66WuYFg
>>list.txt echo https://www.youtube.com/watch?v=iCFTNH4MlAg
>>list.txt echo https://www.youtube.com/watch?v=1ZYCZAa30Bc
>>list.txt echo https://www.youtube.com/watch?v=FAH1mCZNRIg
>>list.txt echo https://www.youtube.com/watch?v=udVWvKrKBa0
>>list.txt echo https://www.youtube.com/watch?v=4r-HsmBhoFE
>>list.txt echo https://www.youtube.com/watch?v=4-unNNxyOd0
>>list.txt echo https://www.youtube.com/watch?v=1K495_8FTy8
>>list.txt echo https://www.youtube.com/watch?v=jRSjhCewH3Y
>>list.txt echo https://www.youtube.com/watch?v=oDoQrjTkD9M
>>list.txt echo https://www.youtube.com/watch?v=BdAlZDLRk5o
>>list.txt echo https://www.youtube.com/watch?v=NF30CVGHYAQ
>>list.txt echo https://www.youtube.com/watch?v=VgXbZspMnd8
>>list.txt echo https://www.youtube.com/watch?v=YrK7oHWjHD4
>>list.txt echo https://www.youtube.com/watch?v=32Gf4DAnpJg
>>list.txt echo https://www.youtube.com/watch?v=p9rEI5ezxQQ
>>list.txt echo https://www.youtube.com/watch?v=p14_3HovbyI
>>list.txt echo https://www.youtube.com/watch?v=wfnlqd1neAI
>>list.txt echo https://www.youtube.com/watch?v=zAUAGep3PcQ
>>list.txt echo https://www.youtube.com/watch?v=tce5vWlXGa8
>>list.txt echo https://www.youtube.com/watch?v=F9QyaaA6QQ0
>>list.txt echo https://www.youtube.com/watch?v=GNM98pBx_m0
>>list.txt echo https://www.youtube.com/watch?v=TemdMRwAEZQ
>>list.txt echo https://www.youtube.com/watch?v=0d8LFALXv_U
>>list.txt echo https://www.youtube.com/watch?v=d_FmTf3cv-k
>>list.txt echo https://www.youtube.com/watch?v=XN1DGUjeRVc
>>list.txt echo https://www.youtube.com/watch?v=v3nZmhE-zbQ
>>list.txt echo https://www.youtube.com/watch?v=gWEh87L7T5M
>>list.txt echo https://www.youtube.com/watch?v=VqpRL_s-HEU
>>list.txt echo https://www.youtube.com/watch?v=_ybXYdvgTME
>>list.txt echo https://www.youtube.com/watch?v=CVrXrkwYXN8
>>list.txt echo https://www.youtube.com/watch?v=lBbFpfyAV7M
>>list.txt echo https://www.youtube.com/watch?v=Ope_ow82QKU
>>list.txt echo https://www.youtube.com/watch?v=J3Hfyjeaxpk
>>list.txt echo https://www.youtube.com/watch?v=8bXzEg8RZ8I
>>list.txt echo https://www.youtube.com/watch?v=kpA7rFpNE7Q
>>list.txt echo https://www.youtube.com/watch?v=IljXmwSD2TQ
>>list.txt echo https://www.youtube.com/watch?v=UE7p_n7kYHc
>>list.txt echo https://www.youtube.com/watch?v=YFE6_MR5VP4
>>list.txt echo https://www.youtube.com/watch?v=-q4dKbHWbfw
>>list.txt echo https://www.youtube.com/watch?v=N4DVp7bN7FI
>>list.txt echo https://www.youtube.com/watch?v=e5RWjsJP3Ng
>>list.txt echo https://www.youtube.com/watch?v=whZFfKtkrzM
>>list.txt echo https://www.youtube.com/watch?v=8cVmzTx_jeI
>>list.txt echo https://www.youtube.com/watch?v=SyJ9J4WKFkI
>>list.txt echo https://www.youtube.com/watch?v=DcpbK5BffQc
>>list.txt echo https://www.youtube.com/watch?v=ThRKmNs8UK4
>>list.txt echo https://www.youtube.com/watch?v=04C3ll-BaEw
>>list.txt echo https://www.youtube.com/watch?v=tev7R7qtpEk
>>list.txt echo https://www.youtube.com/watch?v=aXYJgE0dtNA
>>list.txt echo https://www.youtube.com/watch?v=MILPPXQ_JCk
>>list.txt echo https://www.youtube.com/watch?v=LE0hdsuBI-Y
>>list.txt echo https://www.youtube.com/watch?v=AnggK-7GLpQ
>>list.txt echo https://www.youtube.com/watch?v=xTlNLLaaKh4
>>list.txt echo https://www.youtube.com/watch?v=eZqg2C8wsoI
>>list.txt echo https://www.youtube.com/watch?v=0RY7dX4iXKA
>>list.txt echo https://www.youtube.com/watch?v=aqsjcXLtvIE
>>list.txt echo https://www.youtube.com/watch?v=5AvjaNFSvP0
>>list.txt echo https://www.youtube.com/watch?v=7ScEUrKunjY
>>list.txt echo https://www.youtube.com/watch?v=bqKiCta9Yr0
>>list.txt echo https://www.youtube.com/watch?v=QoluxOcb2lA
>>list.txt echo https://www.youtube.com/watch?v=oN0IeNenNIU
>>list.txt echo https://www.youtube.com/watch?v=yCaNRoPY65w
>>list.txt echo https://www.youtube.com/watch?v=KR4ikcdPuKM
>>list.txt echo https://www.youtube.com/watch?v=h8gDb03RqLU
>>list.txt echo https://www.youtube.com/watch?v=xoVNPMH9XaY
>>list.txt echo https://www.youtube.com/watch?v=T_L6-I8EkKE
>>list.txt echo https://www.youtube.com/watch?v=u2wd3dJfypI
>>list.txt echo https://www.youtube.com/watch?v=DmAmTIHuOxE
>>list.txt echo https://www.youtube.com/watch?v=8muCGRCJ4FU
>>list.txt echo https://www.youtube.com/watch?v=9aq1JX7orbo
>>list.txt echo https://www.youtube.com/watch?v=atBeiY1nHGc
>>list.txt echo https://www.youtube.com/watch?v=f6dYJkF34Qk
>>list.txt echo https://www.youtube.com/watch?v=Uw59xWl7njI
>>list.txt echo https://www.youtube.com/watch?v=NMjHbnz6hUo
>>list.txt echo https://www.youtube.com/watch?v=2AekUU8CL8w
>>list.txt echo https://www.youtube.com/watch?v=3rDj7_x0bNc
>>list.txt echo https://www.youtube.com/watch?v=miaFhg4L2DM
>>list.txt echo https://www.youtube.com/watch?v=-Ar32umP72Q
>>list.txt echo https://www.youtube.com/watch?v=1fPsrbj94b8
>>list.txt echo https://www.youtube.com/watch?v=luQ9ykesDDs
>>list.txt echo https://www.youtube.com/watch?v=6pWP6cy8BZI
>>list.txt echo https://www.youtube.com/watch?v=aLyOvLuyH-E
>>list.txt echo https://www.youtube.com/watch?v=d2_S_8467Xo
>>list.txt echo https://www.youtube.com/watch?v=S8tkhKd3TeI
>>list.txt echo https://www.youtube.com/watch?v=eJjCFRxCBBg
>>list.txt echo https://www.youtube.com/watch?v=FhY3Xjp-iM8
>>list.txt echo https://www.youtube.com/watch?v=IxpP0UBtVBY
>>list.txt echo https://www.youtube.com/watch?v=fJM0S81_IQI
>>list.txt echo https://www.youtube.com/watch?v=Rd93d4nlTvA
>>list.txt echo https://www.youtube.com/watch?v=K4Ny3jSC7EI
>>list.txt echo https://www.youtube.com/watch?v=IfLkHgIAsg4
>>list.txt echo https://www.youtube.com/watch?v=mKMRaR7tpy4
>>list.txt echo https://www.youtube.com/watch?v=jg3lN1hga8U
>>list.txt echo https://www.youtube.com/watch?v=Mujzb7sd8Tc
>>list.txt echo https://www.youtube.com/watch?v=_-IKULcCFM0
>>list.txt echo https://www.youtube.com/watch?v=I5onuDpOgxQ
>>list.txt echo https://www.youtube.com/watch?v=WOiK81tpsQM
>>list.txt echo https://www.youtube.com/watch?v=Gy7eBSU0BkU
>>list.txt echo https://www.youtube.com/watch?v=K996hCJHkJY
>>list.txt echo https://www.youtube.com/watch?v=dnoWUwlPJ_k
>>list.txt echo https://www.youtube.com/watch?v=BWl1c8Hy9ls
>>list.txt echo https://www.youtube.com/watch?v=PGBH-yDsTR8
>>list.txt echo https://www.youtube.com/watch?v=ihLr7GbOm4k
>>list.txt echo https://www.youtube.com/watch?v=GUmZznK7eZQ
>>list.txt echo https://www.youtube.com/watch?v=-ZGra58CNM0
>>list.txt echo https://www.youtube.com/watch?v=u9XrtajClEU
>>list.txt echo https://www.youtube.com/watch?v=MfGxxMrUwNI
>>list.txt echo https://www.youtube.com/watch?v=OhF25wvMOlY
>>list.txt echo https://www.youtube.com/watch?v=SaTB-GR_L9g
>>list.txt echo https://www.youtube.com/watch?v=Tx6PZtPEKVQ
>>list.txt echo https://www.youtube.com/watch?v=5fDpdYnFh1E
>>list.txt echo https://www.youtube.com/watch?v=ENkAK0gNN2A
>>list.txt echo https://www.youtube.com/watch?v=hBE12wsl2Tc
>>list.txt echo https://www.youtube.com/watch?v=42vG_dVEBQg
>>list.txt echo https://www.youtube.com/watch?v=--LrrJiVBE4
>>list.txt echo https://www.youtube.com/watch?v=oQcvTxXNkp0
>>list.txt echo https://www.youtube.com/watch?v=JI09hTEMftU
yt-dlp.exe --ignore-config -a list.txt --skip-download --write-subs --write-auto-subs --sub-langs="zh-Hans,zh-Hant,zh,zh-CN,zh-TW" --sub-format vtt --no-overwrites --ignore-errors --ignore-no-formats-error --sleep-requests 2 --sleep-subtitles 15 --windows-filenames -o "subtitles/%%(title).60B [%%(id)s].%%(ext)s"
echo.
if exist subtitles.zip del subtitles.zip
dir /b subtitles\*.vtt >nul 2>nul
if errorlevel 1 (
  echo No subtitles were saved. Please take a screenshot of this window and send it to Claude.
  pause
  exit /b 1
)
powershell -NoProfile -Command "Compress-Archive -Path 'subtitles\*' -DestinationPath 'subtitles.zip'"
echo Done. Please send subtitles.zip to Claude.
pause
