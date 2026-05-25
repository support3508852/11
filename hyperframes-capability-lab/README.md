# HyperFrames Capability Lab

## 项目是什么
这是一个离线可打开的「Codex + HyperFrames 功能研究与 HTML 展示台」，用于演示能力边界、推荐工作流、可复制提示词与最小 composition demo。

## 本次学习资料范围
计划参考：HyperFrames Mintlify 文档、GitHub 仓库、HeyGen 说明页、OpenAI Codex Cloud/Plugins/Skills 文档，以及 X 原帖。

> 当前容器网络访问受限：对上述 URL 的 HTTP 请求返回 403，无法在线抓取正文；因此本项目采用“可离线运行 + 文档命令占位 + 环境实测”策略。

## 目录结构
- `index.html`：单页展示台。
- `styles.css`：控制台风格视觉。
- `app.js`：能力卡片、命令区、提示词复制逻辑。
- `compositions/demo.html`：12 秒竖屏 fallback composition。

## 如何运行
### 方式 1：直接打开（推荐）
双击或浏览器打开：
- `hyperframes-capability-lab/index.html`

### 方式 2：本地静态服务器
```bash
cd hyperframes-capability-lab
python3 -m http.server 5173
# 浏览器打开 http://localhost:5173
```

## HyperFrames/Codex 命令参考（按官方文档命名）
```bash
npx skills add heygen-com/hyperframes
npx hyperframes init
npx hyperframes doctor
npx hyperframes preview
npx hyperframes lint
npx hyperframes render
codex plugin marketplace add heygen-com/hyperframes --sparse .codex-plugin --sparse skills --sparse assets
```

## 当前环境验证结果（2026-05-25 UTC）
- Node: `v24.15.0`
- npm: `11.4.2`
- pnpm: `10.28.1`
- bun: `1.2.14`
- FFmpeg: 未安装（`ffmpeg: command not found`）
- codex CLI: 未安装（`codex: command not found`）
- 外网文档访问：403 Forbidden

## 已验证 vs 可扩展能力
### 已验证
- 静态展示页可生成并可本地启动。
- fallback composition 可在浏览器内按时间线轮播 4 场景。

### 基于官方生态命名的可扩展能力（本环境未在线验证）
- HyperFrames init / preview / lint / render / doctor。
- Codex plugin marketplace add 与 skills add 流程。

## 接入真实视频工作流的下一步
1. 安装 FFmpeg 与可用 Node LTS（建议 20/22）并验证 `hyperframes doctor`。
2. 建立 `assets/`（配音、BGM、产品图、口播素材）与 `data/`（脚本、字幕、版本变量）目录。
3. 将 Seedance / Runway / Pika / 可灵生成素材落盘到 `assets/generated/`，由 composition 按规则自动引用。
4. 增加批量渲染脚本（例如按渠道输出 9:16、1:1、16:9 三套成片）。
5. 接 CI（lint + render smoke test）防止模板回归。
