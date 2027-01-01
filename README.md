# 无穷附近 · Evernear Commons

一个开放的中文问题档案。四篇起始记录从社区操场延伸到地球能源、知识保存和轨道通信。首页可按尺度、领域、状态和类型筛选，在尺度星图中查看相关问题与外部资源。

## 本地运行

使用 Node 22.12+ 和 npm，在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

提交前执行 `npm run build && npm test`。构建依次运行 Astro 检查、静态生成与 Pagefind 索引。用 `npx astro preview` 验证 dist 中的全文搜索。开发模式没有索引时只搜索卡片。仅验证源代码可执行 `npm test -- --exclude tests/build-smoke.test.ts`。

## 静态托管

发布 `dist` 中的全部文件。站点提供 `api/problems.json`、`rss.xml` 与 `llms.txt`，地址均相对于站点首页。RSS 可作为 WeKnora 的订阅源。按 .env.example 配置构建环境后重新构建，公开变量不可包含密钥。

- SITE_URL 默认为 https://evernear.pages.dev，只读取协议、主机和端口。
- `BASE_PATH` 默认是 `/`，负责指定部署路径。`/evernear` 与 `/evernear/` 等效，即使 SITE_URL 已包含路径也只添加一次。
- PUBLIC_SUBMIT_FORM_URL 可填微信内免登录的腾讯或飞书表单，留空回退到 GitHub Issue 选择页。表单应包含投稿类型、编号、昵称、文字摘要、脱敏外链和授权勾选项，禁止上传文件。详情入口附带 problemId 和 type 参数。
- PUBLIC_WEKNORA_WIDGET_URL 默认留空。仅在确认可信后填写公开 HTTPS 脚本地址。默认无第三方挂件或外部字体。

### GitHub Pages

在仓库 Settings → Pages → Build and deployment 选择 GitHub Actions。推送到 main 会自动发布到 https://mtrista.github.io/evernear/ 。工作流默认使用 `SITE_URL=https://mtrista.github.io/evernear` 和 `BASE_PATH=/evernear`。

在 Settings → Secrets and variables → Actions → Variables 中设置 Repository Variables。工作流读取 `vars.SITE_URL`、`vars.BASE_PATH`、`vars.PUBLIC_SUBMIT_FORM_URL` 与 `vars.PUBLIC_WEKNORA_WIDGET_URL`。填入腾讯文档收集表公开链接后，在 Actions → Deploy Pages → Run workflow 选择 main 重新部署，变量变更本身不会触发构建。绑定自定义域名后将 SITE_URL 改为新域名的 HTTPS 地址，并显式设置 BASE_PATH 为 `/`。

本地复现项目页时，在同一终端执行以下命令，然后访问预览服务的 `/evernear/`。

```sh
export SITE_URL=https://mtrista.github.io/evernear BASE_PATH=/evernear
npm run build && npm test
npx astro preview
```

### EdgeOne Pages / Cloudflare Pages

使用 Node 22.12+，构建命令为 `npm ci && npm run build`，输出目录为 `dist`。把 SITE_URL 设为平台分配的 HTTPS 地址或自定义域名地址，BASE_PATH 设为 `/`。其他公开变量按需填写，保存后重新部署。

上线前需在目标网络和微信内复核域名、分享、表单权限与外链可用性。网络标记仅供参考。

## 贡献、授权与撤稿

参阅[贡献指南](CONTRIBUTING.md)。代码采用 [MIT](LICENSE)，内容采用 [CC BY-SA 4.0](CONTENT-LICENSE.md)。请通过 [Issue](https://github.com/mTrista/evernear/issues/new/choose) 提交撤稿编号和页面链接，不要重述敏感信息。公开 Git 历史和外部副本可能永久保留。
