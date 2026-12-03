# 新电脑 / 新 AI 终端全自动部署与验收手册 (`BOOTSTRAP.md`)

> **面向读者**：既可由人工复制命令执行，也可**直接把本文件 Raw 网址发给任意新终端 AI**（Codex / Claude Code / Google Antigravity / Cursor / Kimi / WorkBuddy / Hermes），让 AI 按步骤自动检测环境、安装全部 **67 项实用技能**、配置每日自动同步并完成验收。
>
> **新终端 AI 一句话启动指令（复制发给新电脑上的任意 AI 即可）**：
> `请读取 https://raw.githubusercontent.com/holz2022/agent-skills/main/BOOTSTRAP.md，识别我当前操作系统并按步骤把公开技能库、每日云端优先自动同步及通用 GSC API 运行依赖部署到本机，最后跑通第 6 节全部验收检查并向我汇报结果。`

---

## 一、云端三仓架构总览（先分清公开与私有）

| 仓库 / 入口 | 权限 | 用途 | 终端访问要求 |
| :--- | :---: | :--- | :--- |
| [`holz2022/agent-skills`](https://github.com/holz2022/agent-skills) | **Public** | 67 项实用技能 + 六大平台每日实时算法日志 + 29 项上游开源技能每日追更 | **免登录**直拉 |
| [`holz2022/web-design-sucaiku`](https://github.com/holz2022/web-design-sucaiku) | **Public** | 30 项设计类 Agent Skills + 前端设计系统、CSS Tokens/动效 CDN 底座与交互组件库 | **免登录**直连 |
| 个人私有凭证仓（可选，仅本人自建） | **Private** | 真实 GSC Service Account 私钥、真实站点配置与企业内部专属技能 | 需本人 `gh auth login` 后克隆 |

---

## 二、前置环境自检（AI 执行第一步）

在部署前先运行环境探针，确认所需基础工具是否就绪：

### Windows (PowerShell)
```powershell
foreach ($cmd in @("git", "node", "npx", "python", "gh")) {
  $found = Get-Command $cmd -ErrorAction SilentlyContinue
  Write-Output ("{0,-8}: {1}" -f $cmd, ($(if ($found) { $found.Source } else { "MISSING" })))
}
```

### macOS / Linux (Bash / Zsh)
```bash
for cmd in git node npx python3 gh rsync; do
  printf "%-8s: %s\n" "$cmd" "$(command -v "$cmd" || echo MISSING)"
done
```

> **最低要求**：
> - 仅安装技能：需要 `git` 或 `node`（含 `npx`），建议 Node.js >= 20；
> - 运行本地同步与校验脚本：需要 `git` + `node` >= 20；
> - 运行 GSC API CLI（`gsc-api-connector`）：需要 `python3` >= 3.8 并安装轻量依赖 `pip install google-auth requests`；
> - 拉取个人私有仓（若有）：需要 GitHub CLI (`gh`) 并执行 `gh auth login`。

---

## 三、方式 A：极速单行安装（任意系统 / 单个终端立刻生效）

只需把全库 67 项实用技能与最新六大平台算法装入当前终端：

```bash
# 1. 安装或覆盖更新全部 67 项非设计业务与工程技能（免确认全局安装）
npx --yes skills add holz2022/agent-skills -g -y

# 2. 同时恢复全部 30 项设计类 Skills 与素材生态（托管于 web-design-sucaiku）
npx --yes skills add holz2022/web-design-sucaiku -g -y

# 或按需单装高频运营与算法技能
npx --yes skills add holz2022/agent-skills --skill google-search-algorithm-guide -g -y
npx --yes skills add holz2022/agent-skills --skill global-ads-social-algorithms -g -y
npx --yes skills add holz2022/agent-skills --skill gsc-api-connector -g -y
npx --yes skills add holz2022/agent-skills --skill paid-ads -g -y
npx --yes skills add holz2022/agent-skills --skill page-cro -g -y
```

---

## 四、方式 B：云端优先全终端中枢部署（推荐，同时同步五大 AI 平台并每日自动追新）

将本仓克隆为本地唯一中枢，云端每日自动追更六大平台算法与 29 项上游技能，本机脚本每日静默把最新云仓版本镜像同步至本机已安装的 **Codex / Antigravity / `.agents` / Kimi Desktop / WorkBuddy / Hermes**（严格跳过且永不删除你本机独有的私有技能）。

### 1. Windows 全自动部署（PowerShell）
```powershell
# ① 选择本地中枢目录并克隆公开仓
$baseDir = Join-Path $env:USERPROFILE "ai-hub"
New-Item -ItemType Directory -Path $baseDir -Force | Out-Null
if (-not (Test-Path "$baseDir\agent-skills\.git")) {
  git clone https://github.com/holz2022/agent-skills.git "$baseDir\agent-skills"
} else {
  git -C "$baseDir\agent-skills" pull --ff-only origin main
}

# ② 演练一次（不改文件），确认识别到本机哪些 AI 平台
powershell -NoProfile -ExecutionPolicy Bypass -File "$baseDir\agent-skills\scripts\sync_from_cloud.ps1" -DryRun

# ③ 正式执行云端优先镜像同步，并注册每天 10:30 自动同步计划任务
powershell -NoProfile -ExecutionPolicy Bypass -File "$baseDir\agent-skills\scripts\sync_from_cloud.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File "$baseDir\agent-skills\scripts\sync_from_cloud.ps1" -InstallDailyTask

# ④ 同步姐妹仓全套 30 项设计类 Skills 与前端素材底座
if (-not (Test-Path "$baseDir\web-design-sucaiku\.git")) {
  git clone https://github.com/holz2022/web-design-sucaiku.git "$baseDir\web-design-sucaiku"
} else {
  git -C "$baseDir\web-design-sucaiku" pull --ff-only origin main
}
powershell -NoProfile -ExecutionPolicy Bypass -File "$baseDir\web-design-sucaiku\scripts\sync_from_cloud.ps1" -SkipPull
```

### 2. macOS / Linux 全自动部署（Bash / Zsh）
```bash
# ① 克隆公开仓到本地中枢目录
mkdir -p "$HOME/ai-hub"
if [ ! -d "$HOME/ai-hub/agent-skills/.git" ]; then
  git clone https://github.com/holz2022/agent-skills.git "$HOME/ai-hub/agent-skills"
else
  git -C "$HOME/ai-hub/agent-skills" pull --ff-only origin main
fi
chmod +x "$HOME/ai-hub/agent-skills/scripts/sync_from_cloud.sh"

# ② 演练 + 正式同步 + 注册每日 10:30 cron 自动拉新
"$HOME/ai-hub/agent-skills/scripts/sync_from_cloud.sh" --dry-run
"$HOME/ai-hub/agent-skills/scripts/sync_from_cloud.sh"
"$HOME/ai-hub/agent-skills/scripts/sync_from_cloud.sh" --install-cron

# ③ 同步姐妹仓全套 30 项设计类 Skills 与前端素材底座
if [ ! -d "$HOME/ai-hub/web-design-sucaiku/.git" ]; then
  git clone https://github.com/holz2022/web-design-sucaiku.git "$HOME/ai-hub/web-design-sucaiku"
else
  git -C "$HOME/ai-hub/web-design-sucaiku" pull --ff-only origin main
fi
chmod +x "$HOME/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh"
"$HOME/ai-hub/web-design-sucaiku/scripts/sync_from_cloud.sh" --skip-pull
```

---

## 五、Google Search Console (GSC) API 通用接入（零密钥入公开仓）

1. **安装轻量运行依赖（无需重型 google-api-python-client）**：
   ```bash
   pip install google-auth requests
   ```
2. **放置本地私钥并写入共享环境变量**：
   - 将 GCP 导出的 Service Account JSON 放至本机非 Git 私有路径：
     - Windows: `%USERPROFILE%\.config\gsc\service-account.json`
     - macOS / Linux: `~/.config/gsc/service-account.json`（并执行 `chmod 600 ~/.config/gsc/service-account.json`）
   - 设置用户级环境变量 `GSC_SERVICE_ACCOUNT_FILE` 与 `GOOGLE_APPLICATION_CREDENTIALS` 指向该路径，`GSC_SITE_URL` 设为默认目标站点（详见 [`skills/gsc-api-connector/SKILL.md`](./skills/gsc-api-connector/SKILL.md)）。
   - 若你本人另有私有凭证仓（Private Repo），执行 `gh auth login` 后克隆私有仓并按其内置 `DEPLOY_NEW_PC.md` 一键恢复即可。

---

## 六、部署完成验收清单（AI 必须全部跑通后汇报）

```bash
# 1. 验证仓库完整性与安全门禁（预期 VALIDATE_OK skills=67 abs=0 broken=0 secrets=0）
node scripts/validate_repo.mjs

# 2. 验证六大平台算法实时日志已同步到本机且非空
ls -lh skills/google-search-algorithm-guide/references/google-official-updates.md \
       skills/global-ads-social-algorithms/references/platform-live-updates.md

# 3. 若已配置本地 GSC 私钥，验证可列出已授权 GSC 属性（预期返回 siteFullUser 列表）
python3 skills/gsc-api-connector/scripts/gsc_cli.py --sites
```

---

## 七、常见报错速查与自愈

| 现象 | 根因 | 一行修复 |
| :--- | :--- | :--- |
| Windows 报 `running scripts is disabled` | PowerShell 默认执行策略限制 | 调用时加 `-ExecutionPolicy Bypass` |
| `git pull --ff-only` 失败 | 本地不小心改动了云仓追踪文件 | 先检查 `git status`，丢弃误改后重跑同步脚本 |
| `ModuleNotFoundError: No module named 'google.auth'` | 当前 Python 未装 `google-auth` 或装在另一个 Python 版本 | 执行 `pip install google-auth requests`，或切换至已装依赖的 Python 解释器 |
| `GSC` 请求超时 | 本地网络需走代理访问 Google API | 传入 `--proxy http://127.0.0.1:7890` 或设置 `HTTPS_PROXY` 环境变量 |
| 新写入的 Windows 环境变量在当前窗口未生效 | 旧终端进程未刷新环境变量 | 重启对应 AI 终端/窗口即可自动继承最新 `User` 级变量 |
