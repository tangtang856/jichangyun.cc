# Cloudflare Pages 部署与上线指南（jichangyun.cc）

## 1. 仓库与构建配置

- **Git 仓库：** `https://github.com/tangtang856/jichangyun.cc`
- **生产分支：** `main`
- **构建命令（Build command）：** `npm run build`
- **构建输出目录（Build output directory）：** `dist`
- **Node.js 版本：** `20`（可在环境变量设置 `NODE_VERSION=20`）

> 本站为纯静态 HTML + 原生 CSS 架构，`npm run build` 仅执行静态文件整理打包到 `dist/` 并自动同步 `sitemap.xml` 与 `sitemap-index.xml`，无需复杂打包器，构建耗时约 1 秒内完成。

## 2. Cloudflare Pages 首次接入步骤（需人工登录操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权 GitHub 并选择仓库 `tangtang856/jichangyun.cc`。
3. 填写构建设置：
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 点击 **Save and Deploy**。
5. 部署成功后，进入项目的 **Custom domains**，绑定正式域名 `jichangyun.cc`（以及可选的 `www.jichangyun.cc` 跳转到主域名）。

## 3. SSL/TLS 与跳转规则建议

- Cloudflare SSL/TLS 模式设为 **Full (strict)**。
- 开启 **Always Use HTTPS**，确保所有访问统一使用 `https://jichangyun.cc/...` 与全站 Canonical 一致。
- 若使用 `www.jichangyun.cc`，建议在 Cloudflare Redirect Rules 中配置 `301` 永久重定向至 `https://jichangyun.cc`。

## 4. 本地双击（file://）与线上一致性说明

- 所有页面 CSS、JS、图片及站内页面链接均采用标准相对路径（如 `css/style.css`、`../../css/style.css`、`recommend/budget/index.html`），无 `/` 根绝对路径，本地直接双击 `index.html` 或部署至 Cloudflare Pages 均可正常加载与跳转。
- 站点静态资源缓存头已配置于根目录 `_headers`（构建时同步复制到 `dist/_headers`）。
