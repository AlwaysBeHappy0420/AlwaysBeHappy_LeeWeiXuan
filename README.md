# AlwaysBeHappy_LeeWeiXuan

李维旋的个人网站：https://alwaysbehappy0420.github.io/AlwaysBeHappy_LeeWeiXuan/

整个网站只有一个点和一条线。点是名字里 “Wei” 的 i 上那一点，也是“旋”字里“方”的那一点；线是它站的地面。
往下滑会穿过地底，从地球另一头出来。

纯静态网站，没有框架，不需要构建。推到 `main` 就会上线。

## 本地预览

```
python -m http.server 8080
```

然后打开 http://localhost:8080 。想看加载动画，打开 http://localhost:8080/?slow 。

## 要改什么，去哪里改

| 想改的内容 | 文件 |
|---|---|
| 首页的所有文字（英、简、繁、日） | `js/i18n.js` |
| 项目详情：图片、视频、说明、章节 | `js/cases.js` |
| 每种语言的底色 | `js/app.js` 开头的 `BG` |
| 太阳和月亮的位置 | `js/app.js` 的 `SUN`、`SUN_TALL`（手机） |
| 版面、字号 | `css/style.css` |
| 履历 | `PDFs/`（换成同名文件即可） |

**改了中文或日文之后，要重新生成字体。** 字体文件只包含网站用到的字，新加的字如果不在里面，会变成系统字体：

```
pip install fonttools brotli
python tools/build_fonts.py
```

### 给项目加一张图或一段视频

1. 把文件放进 `media/`。图片建议 WebP，视频建议先压缩：
   `ffmpeg -i 原始.mp4 -an -vf scale=1120:-2 -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart media/名字.mp4`
2. 在 `js/cases.js` 对应的章节里加一项：`t` 是标题，`i` 是图片（或 `v` 是视频），`d` 是说明，四种语言都要写。

地图上的站点会自动多一个。

## 文件夹

- `media/`：网站实际使用的图片和视频（已压缩）
- `Images/`：原始素材，网站不再读取，只作备份
- `fonts/`：字体（Gabarito、Noto Sans，SIL Open Font License）
- `tools/`：生成字体和名字轮廓的脚本
