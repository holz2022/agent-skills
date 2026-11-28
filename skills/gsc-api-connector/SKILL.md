---
name: gsc-api-connector
description: "Google Search Console (GSC) API 跨终端接入配置、Service Account / OAuth 2.0 双模式鉴权与 SEO 诊断查询工具。支持在 Codex / Antigravity / Kimi / WorkBuddy / Hermes 中统一读取脱敏配置模板与本地安全凭证，一键拉取 28 天排名、Striking Distance (4-20位)、高曝光低 CTR 改写机会、同词多页蚕食预警及 URL 收录巡检。"
---

# Google Search Console (GSC) API 跨终端接入与诊断技能 (`gsc-api-connector`)

> **公有仓安全红线**：真实 Google Cloud `service-account.json` 私钥、OAuth `client_secret`、`.gsc-token.json` 与私有企业域名清单**绝不允许提交到公开 Git 仓库**。本技能仅在云仓托管 100% 脱敏的客户端脚本、环境变量模板与终端 MCP 配置样例；真实凭证统一通过环境变量或本机私有路径注入。

---

## 一、推荐接入架构：所有 AI 终端共享同一份本地安全凭证

为了避免在 Codex / Antigravity / Kimi / WorkBuddy / Hermes 之间重复复制私钥文件，统一采用 **环境变量单点指向**：

1. **在 Google Cloud 启用 API 并下载 Service Account JSON**
   - 启用 **Google Search Console API** → `IAM & Admin -> Service Accounts` → `Keys -> Add Key -> JSON`。
   - 将下载的密钥放至本机固定私有目录（**位于 Git 仓库之外**），例如：
     - Windows: `%USERPROFILE%\.config\gsc\service-account.json`
     - macOS / Linux: `~/.config/gsc/service-account.json`
2. **在 GSC 后台授权服务账号邮箱**
   - 复制私钥 JSON 里的 `client_email`（形如 `xxx@project-id.iam.gserviceaccount.com`）。
   - 在 Google Search Console 目标站点：`设置 (Settings) -> 用户和权限 (Users and permissions) -> 添加用户`，权限选择 **完整 (Full)**（使用 URL Inspection API 巡检收录时需 Full 权限）。
3. **一次性设置系统/用户环境变量（五大终端自动继承）**
   ```powershell
   # Windows PowerShell（永久写入当前用户环境变量）
   [Environment]::SetEnvironmentVariable("GSC_SERVICE_ACCOUNT_FILE", "$env:USERPROFILE\.config\gsc\service-account.json", "User")
   [Environment]::SetEnvironmentVariable("GSC_SITE_URL", "https://www.example.com/", "User")
   # 如需本地代理（按需开启）
   # [Environment]::SetEnvironmentVariable("HTTPS_PROXY", "http://127.0.0.1:7890", "User")
   ```
   ```bash
   # macOS / Linux (~/.zshrc 或 ~/.bashrc)
   export GSC_SERVICE_ACCOUNT_FILE="$HOME/.config/gsc/service-account.json"
   export GSC_SITE_URL="https://www.example.com/"
   ```

---

## 二、随附脱敏模板与脚本清单

- [`templates/gsc_config.example.json`](./templates/gsc_config.example.json)：多站点监控阈值与 Topic Hub 诊断配置模板（排名 8-20 翻新、11-50 新词机会、低 CTR < 2% 改写、同词多页内耗阈值）。
- [`templates/.env.example`](./templates/.env.example)：Service Account 与 OAuth 2.0 双模式环境变量模板。
- [`templates/terminal-mcp-gsc.example.json`](./templates/terminal-mcp-gsc.example.json)：适用于 Codex / Antigravity / Kimi / WorkBuddy / Hermes 的通用 MCP / 环境变量配置范本（零明文密钥）。
- [`scripts/gsc_cli.py`](./scripts/gsc_cli.py)：支持 **Service Account（优先）** 与 **OAuth 2.0（备用）** 双模式鉴权的 GSC 诊断命令行工具，可直接输出 JSON 给 AI 终端消费。
- [`scripts/gsc_auth.py`](./scripts/gsc_auth.py)：仅当使用 OAuth 2.0 桌面授权流时运行的一次性登录换 Token 脚本。

---

## 三、AI 终端高频诊断命令（直接输出结构化 JSON）

```bash
# 安装依赖（仅需一次）
pip install google-api-python-client google-auth google-auth-httplib2 requests

# 1. 校验凭证并列出当前账号已授权的全部 GSC 站点属性
python scripts/gsc_cli.py --sites --json

# 2. 拉取最近 28 天 Top 50 关键词与点击/曝光/CTR/平均排名
python scripts/gsc_cli.py --queries 50 --days 28 --json

# 3. 精准挖掘 Striking Distance 机会词（排名 4-20 位、曝光 >= 50）
python scripts/gsc_cli.py --striking --days 28 --json

# 4. 排查高曝光低 CTR 待重写页面（曝光 >= 30 且 CTR < 2%）
python scripts/gsc_cli.py --low-ctr --days 28 --json

# 5. 检测同词多页关键词蚕食（同一 Query 触发多个页面且均获曝光）
python scripts/gsc_cli.py --cannibalization --days 28 --json

# 6. 检查单条 URL 的谷歌官方索引/收录状态（URL Inspection API）
python scripts/gsc_cli.py --inspect "https://www.example.com/target-page/" --json
```

---

## 四、搭配本仓其他 SEO 技能的实战闭环

1. 先用 `gsc-api-connector` 拉取 `--striking` / `--low-ctr` / `--cannibalization` 真实一手数据；
2. 对照 [`google-search-algorithm-guide`](../google-search-algorithm-guide/SKILL.md) 与其自动同步日志核对流量波动是否命中官方 Core/Spam 更新窗口；
3. 交给 [`semrush-fullstack-seo-audit`](../semrush-fullstack-seo-audit/SKILL.md) 清理内耗与技术抓取阻塞，并用 [`b2b-seo-authority-writer`](../b2b-seo-authority-writer/SKILL.md) 翻新排名 8-20 位高潜力文章。
