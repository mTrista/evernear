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

将 dist 发布在站点根目录，包含 /api/problems.json、/rss.xml 与 /llms.txt。RSS 可作为 WeKnora 的订阅源。按 .env.example 配置构建环境后重新构建，公开变量不可包含密钥。

- SITE_URL 默认为 https://evernear.pages.dev，正式发布前替换成实际域名。
- PUBLIC_SUBMIT_FORM_URL 可填微信内免登录的腾讯或飞书表单，留空回退到 GitHub Issue 选择页。表单应包含投稿类型、编号、昵称、文字摘要、脱敏外链和授权勾选项，禁止上传文件。详情入口附带 problemId 和 type 参数。
- PUBLIC_WEKNORA_WIDGET_URL 默认留空。仅在确认可信后填写公开 HTTPS 脚本地址。默认无第三方挂件或外部字体。

上线前需在目标网络和微信内复核域名、分享、表单权限与外链可用性。网络标记仅供参考。

## 贡献、授权与撤稿

参阅[贡献指南](CONTRIBUTING.md)。代码采用 [MIT](LICENSE)，内容采用 [CC BY-SA 4.0](CONTENT-LICENSE.md)。请通过 [Issue](https://github.com/mTrista/evernear/issues/new/choose) 提交撤稿编号和页面链接，不要重述敏感信息。公开 Git 历史和外部副本可能永久保留。
