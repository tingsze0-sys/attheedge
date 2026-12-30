# blank space · Szewa Ting

参考站点为 [lundychan.com](https://lundychan.com/)。项目基于原站公开加载的 Framer 组件和静态资源整理，使用 React、Vite、WebGL 和 Canvas。封面署名为 by Szewa Ting，身份为 Independent researcher。封面与三个板块的漂浮背景共用一份矢量字标。三个板块的页脚只保留导航和森林动画。Info 展示 Szewa Ting 的英文简介与教育背景，Writing 第一篇为《Please take off your shoes》（BA，2025）。Work 第三项《The Tethered / 风筝骨》来自[原作品网站](https://thetethered.szewating.com/)。前两件策展作品及其余两篇文章沿用参考站点的内容。

## 构建和部署

Cloudflare Pages 项目名为 `arianting07`，只绑定 `arianting07.szewating.com`。保留根域名 `szewating.com` 及 `edge`、`rulesforliving`、`thetethered` 三个作品站的现有配置。

本分支 `new-website` 保存独立站点源码。原作品使用 `main`，请勿合并到作品站。执行 `npm run build` 后，在 Pages 的直接上传页面上传 `dist` 目录，或上传将该目录内容打包的 `arianting07.zip`。压缩包根目录应包含 `index.html`。在这个新项目的 Custom domains 中添加上述子域名。

安装 Node.js 22.16 或更新版本，在项目目录中运行以下命令。

```sh
npm ci
npm test
npm run build
npm start
```

打开 [http://localhost:3000](http://localhost:3000)。按 Ctrl+C 停止。可用环境变量 `PORT` 和 `HOST` 调整端口及监听地址。

| 板块 | 入口 | 内容 |
| --- | --- | --- |
| Work | `/` | 动态首页，向下滚动或点击 Selected work 查看两件策展作品及动画短片《The Tethered》。短片直达路径为 `/the-tethered` |
| Writing | `/writing-samples` | 3 篇文章。第一篇可通过 `/please-take-off-your-shoes` 直达，支持查看原版跨页 PDF |
| Info | `/Info` | 个人简介与教育背景 |

详情页支持直接访问、刷新和浏览器前进后退。阅读作品时可通过目录跳转章节，用 Esc 键关闭大图或详情页。手机端从底部浮动导航切换板块。

## 修改源码

```sh
npm ci
npm run dev
```

打开终端打印的本地地址。开发服务器会在编辑后刷新页面。编辑完成后，用以下命令检查项目并更新编译结果。

```sh
npm test
npm run build
npm start
```

如果已有预览占用 3000 端口，先停止原进程。运行 `npm run build` 后，`dist` 会包含全部静态资源，可单独部署到域名根目录。请把找不到对应文件的页面路径回退到 `/index.html`，以支持详情页直达。

| 修改位置 | 用途 |
| --- | --- |
| `src/catalog.js` | 目录、类别、作品卡片和路由 |
| `src/content/` | 站点设置、作品、文章及各详情页布局。Info 文案位于 `settings.json` 的 `infoContent` 字段 |
| `src/profile.jsx`、`src/footer.jsx` | 个人资料与页脚 |
| `src/art/blank-space.svg` | 封面、动态背景与静态显示共用的字标 |
| `src/publication.jsx` | 封面署名、个人简介和主板块布局 |
| `src/cover.jsx`、`src/art/`、`src/prints.js` | 首页动态图形、着色器和封面纹理 |
| `src/glass.jsx`、`src/navigation.jsx` | 玻璃效果和导航 |
| `src/reader.jsx`、`src/media.jsx` | 详情阅读器与媒体 |
| `src/styles/` | 排版、响应式布局与过渡 |
| `public/` | 本地字体、图片、动图、视频与第一篇文章的跨页 PDF |

## 动效与素材

封面与页面背景支持 WebGL 2。开启“减少动态效果”后会显示静止画面。浏览器不支持 WebGL 时，页面直接显示同一份 SVG。正常播放时，图形会随时间和指针位置变化。

《风筝骨》可在站内点击播放 3 分 01 秒有声原片，标题旁的链接在新标签页打开短片网站。其他 3 段演示视频保留无声版本。页面运行所需的字体与媒体均已本地化。原站的外部链接仍指向原地址，点击前请留意收件人或目标站点。项目移除了原站统计脚本，默认保留禁止搜索引擎索引的指令。

站点设计、代码、作品、文章、品牌与媒体的权利归相应权利人所有。对外发布或商用前请确认相关授权，并检查署名、个人资料和联系方式。依赖与字体许可见 `THIRD_PARTY_NOTICES.txt`。
