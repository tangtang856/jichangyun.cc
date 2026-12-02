# Bing Webmaster Tools 操作指南（jichangyun.cc）

> 注意：以下涉及账号登录、域名所有权授权与控制台点击的操作必须由站点管理员人工登录 [Bing Webmaster Tools](https://www.bing.com/webmasters) 完成，自动化脚本无法替代人工授权。

## 1. 网站验证（Site Verification）

1. 使用 Microsoft / Google / GitHub 账号人工登录 Bing Webmaster Tools。
2. 点击 **Add a site**，输入正式域名：`https://jichangyun.cc`。
3. 推荐验证方式（任选其一）：
   - **DNS 验证（推荐）：** 在域名 DNS 解析商（如 Cloudflare）后台添加 Bing 提供的 `CNAME` 或 `TXT` 验证记录，通常数分钟内生效。
   - **HTML Meta 验证：** 将 Bing 分配的 `<meta name="msvalidate.01" content="..." />` 添加到首页 `index.html` 的 `<head>` 中并重新部署。
   - **Import from Google Search Console：** 若已先完成 GSC 验证，可直接授权导入。

## 2. Sitemap 提交

1. 站点部署上线后，先确认浏览器能直接访问：
   - `https://jichangyun.cc/sitemap-index.xml`
   - `https://jichangyun.cc/sitemap.xml`
   - `https://jichangyun.cc/robots.txt`
2. 在 Bing Webmaster Tools 左侧菜单进入 **Sitemaps** → **Submit sitemap**。
3. 提交 `https://jichangyun.cc/sitemap-index.xml`，等待状态变为 `Success` 并核对已发现 URL 数量（全站共 187 个可索引页面，已自动排除 `404.html`）。

## 3. IndexNow 验证与日常推送

1. 验证密钥文件是否已部署到线上根目录：
   - 默认密钥文件：`https://jichangyun.cc/a7f9c4e2b81d4f6a9c3e5b7d1a2f8e4c.txt`
   - 打开该地址应只返回纯文本密钥 `a7f9c4e2b81d4f6a9c3e5b7d1a2f8e4c`。
2. 每次发布新文章或更新页面并推送上线后，运行：
   - 仅提交新增或修改页面（推荐）：`npm run indexnow`
   - 本地预览提交载荷（不发网络请求）：`npm run indexnow -- --dry-run`
   - 单 URL 提交：`npm run indexnow -- --url https://jichangyun.cc/blog/how-to-choose-airport/index.html`
   - 校验本地密钥文件：`npm run indexnow -- --verify-key`
3. 切勿在无内容变更时反复执行全量提交。IndexNow 返回 HTTP 200/202 仅代表请求已被接收，不代表 Bing 已立即完成收录或给予排名。

## 4. URL Inspection（URL 检查）

- 在控制台左侧进入 **URL Inspection**，输入重点落地页（如 `https://jichangyun.cc/index.html`、`https://jichangyun.cc/ranking/value/index.html`）。
- 查看 **Live URL** 抓取结果，确认返回 HTTP 200、Canonical 与页面正文一致、移动端无阻断资源（CSS/JS 均可访问）。

## 5. Search Performance（搜索表现）

- 上线 1–2 周后在 **Search Performance** 监控以下主攻关键词的展示（Impressions）、点击（Clicks）与平均排名趋势：
  - `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`

## 6. Index Coverage 与 Crawl Issues（索引覆盖与抓取问题）

- 定期检查 **Site Explorer** 与 **Crawl Control / Index Coverage**：
  - 排查是否存在意外 4xx/5xx 状态码；
  - 确认 `404.html` 保持 `noindex`；
  - 检查是否有重复 Canonical 或低价值薄页面告警。
