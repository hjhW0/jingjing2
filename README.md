# 华华与静静 · 山海与日常 (`jingjing2`)

一版面向长期记录的清透胶片山海画册前端，采用纯静态内容驱动，支持通过 GitHub 私有仓库免费部署到 Vercel 或 Cloudflare Pages，让你们随时在手机与电脑浏览器打开浏览。

## 本地运行与打包

```bash
npm install
npm run dev      # 本地预览
npm run build    # 生成 dist/ 静态构建产物
```

默认访问密码为 `250301`（可在 `src/data/couple.js` 中修改或设为空字符串关闭）。

---

## 长期续写指南（如何添加新图集、照片、信件与车票）

所有内容都集中在 `src/data/`，无需改动页面代码，追加配置后推送到 GitHub 即可自动上线：

### 1. 添加新照片或新建一本相册集
1. 把照片放进 `public/assets/photos/`（建议使用英文和数字命名，例如 `photo-07.jpg`）。
2. 如需新建一本图集，在 `src/data/albums.js` 末尾追加一项（记下它的 `id`，如 `chengdu-2026`）。
3. 在 `src/data/photos.js` 末尾追加照片条目，把 `albumId` 设为对应图集的 `id`，并按照片实际横竖比例填写 `orientation: 'landscape'`（横图）或 `'portrait'`（竖图）。

### 2. 添加一封新长信
在 `src/data/letters.js` 的 `LETTERS` 数组末尾追加一项即可，主页书信匣会自动多出一枚新信封：

```js
{
  id: 'letter-2026-0629',
  title: '给静静的生日信',
  date: '2026.06.29',
  year: '2026',
  from: '华华',
  to: '静静',
  direction: '华华 写给 静静',
  occasion: '生日纪念信',
  stampText: '06 · 29',
  sealText: '华',
  excerpt: '信里最想留作封面摘录的一句话。',
  paragraphs: [
    '第一段内容……',
    '第二段内容……',
  ],
  signOff: '爱你的，\n华华',
}
```

### 3. 添加新车票、新心愿或新轻音乐
- **新车票**：编辑 `src/data/tickets.js`，`linkedPhotoId` 填对应照片 `id` 即可支持点击直达合照。
- **新心愿 / 标记已完成**：编辑 `src/data/wishes.js`。
- **新背景轻音乐**：将音频放进 `public/assets/music/`，并在 `src/data/playlist.js` 中追加一项。

---

## 推荐免费私密部署方案（源码私密 + 手机随时打开）

本工程 `vite.config.js` 已配置通用相对路径 `base: './'`，推荐以下部署方式：

1. 在 GitHub 创建一个 **Private（私密）** 仓库，将 `jingjing2` 文件夹内容推送上去。
2. 前往 **Vercel** (https://vercel.com) 或 **Cloudflare Pages** (https://pages.cloudflare.com)，使用 GitHub 账号登录并导入该私密仓库：
   - **Framework Preset**：`Vite`
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
3. 点击部署即可获得 HTTPS 网址，微信与手机浏览器都能随时打开；以后每次在本地添加新照片或新信并 `git push`，约 1 分钟会自动更新线上页面。
