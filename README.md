# ClashTizi 机场节点知识库 (`clashtizi.pro`)

纯 **HTML + 原生 CSS + 极简无依赖原生 JS** 构建的「机场节点知识库」静态网站，**无需 Node.js、无需构建器、无需 `npm install`**。

所有 CSS、JS、图片、favicon 与站内页面跳转链接均严格使用**标准相对路径**（如 `css/style.css`、`../css/style.css`、`clash/index.html`），并显式指向 `.html` 文件：

- 本地直接双击 `index.html`（`file://` 协议）即可完整浏览与跳转；
- 站内搜索使用静态脚本 `js/search-data.js`，在 `file://` 下无 CORS 跨域报错；
- 直接上传至任何静态托管平台或 Nginx 服务器即可秒开访问。

## 目录结构

```text
clashtizi.pro/
├── index.html                  # 首页
├── about.html                  # 关于本站
├── contact.html                # 联系我们
├── privacy.html                # 隐私说明
├── 404.html                    # 404 页面
├── archive.html                # 时间归档
├── search.html                 # 站内搜索（兼容 file://）
├── sitemap.xml                 # 站点地图
├── robots.txt                  # 爬虫指引
├── rss.xml                     # RSS 订阅
├── llms.txt                    # 生成式搜索索引
├── css/
│   └── style.css               # 原生轻量全局样式（含浅/深色主题）
├── js/
│   ├── main.js                 # 极简原生 JS（主题切换 + 移动端导航抽屉）
│   └── search-data.js          # 本地搜索索引数据
├── images/                     # 10 张本地轻量 SVG 封面图、logo 与流程图
├── recommendations/            # 机场推荐栏目
├── clash/                      # Clash 知识库（四大主题）
├── rankings/                   # 机场排行（含对照总表）
├── reviews/                    # 机场测评
├── tutorials/                  # 使用教程
├── blog/                       # 博客文章（含 page-2.html 分页）
├── categories/                 # 分类归档页
├── tags/                       # 标签归档页（安全 ASCII 文件名，兼容 Windows/file://）
└── templates/                  # 可直接复制新建的纯 HTML 文章与测评模板
```

## 本地预览方式

- 直接在文件管理器中双击根目录的 `index.html`（`file://` 协议即可正常加载样式、图片、搜索与全部站内跳转）。
- 或使用任意轻量本地静态服务器（例如 VS Code Live Server、`python -m http.server` 等）预览。

## 新增与更新页面

1. 复制 `templates/article-template.html` 或 `templates/review-template.html` 到对应栏目目录（如 `clash/new-guide.html`）。
2. 修改 `<title>`、`meta description`、`canonical` URL、Open Graph、正文与更新时间。
3. **路径规范**：确保所有站内资源和链接均使用相对路径（根目录用 `css/style.css`、`images/...`，一级子目录用 `../css/style.css`、`../images/...`），切勿使用以 `/` 开头的根绝对路径。
4. 在对应栏目的 `index.html`、`archive.html`、`js/search-data.js` 和 `sitemap.xml` 中追加新页面入口。

## 部署到 `clashtizi.pro`

由于站点本身就是纯静态 HTML/CSS/JS，无需任何构建命令：

- **Cloudflare Pages / Netlify / Vercel**：上传整个目录（或连接 Git 仓库），构建命令留空，输出目录填 `.`。
- **Nginx**：将整个目录（排除 `templates/` 和 `README.md` 均可）上传至 `/var/www/clashtizi.pro/`，配置 `error_page 404 /404.html;` 与 HTTPS 即可。

上线后可在 Google Search Console 与 Bing Webmaster Tools 提交 `https://clashtizi.pro/sitemap.xml`。
