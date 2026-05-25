const capabilities = [
  '用 HTML/CSS/JS 写视频 composition',
  '预览视频',
  '渲染 MP4 / MOV / WebM',
  '管理时间线',
  '添加字幕、标题、lower third',
  '制作产品短片',
  '制作社媒竖屏短视频',
  '制作数据可视化视频',
  '网站转视频（website-to-video）',
  'TTS / 字幕 / 转录 / 背景移除等预处理',
  '批量模板与多版本广告',
  '自然语言驱动反复改稿（节奏/字幕/动效/音效）'
];

const commands = `# Skills / Plugin
npx skills add heygen-com/hyperframes
codex plugin marketplace add heygen-com/hyperframes --sparse .codex-plugin --sparse skills --sparse assets

# HyperFrames core
npx hyperframes init
npx hyperframes doctor
npx hyperframes preview
npx hyperframes lint
npx hyperframes render

# 当前容器检查结果（2026-05-25）
node -v      => v24.15.0
npm -v       => 11.4.2
pnpm -v      => 10.28.1
bun -v       => 1.2.14
ffmpeg       => not found
codex CLI    => not found
外网文档访问   => HTTP 403 (受限)`;

const prompts = [
  '请基于我的产品卖点（轻量、防水、24h 续航）生成一个 15 秒竖屏广告，4 个场景：痛点、功能、对比、CTA。输出 HyperFrames composition 与字幕样式。',
  '把 https://example.com 的首页改写成 20 秒网站转视频脚本：先 3 秒品牌主张，再功能轮播，再用户评价，最后行动按钮。请附带镜头切换节奏。',
  '为 TikTok 制作 12 秒冲击式广告，比例 1080x1920，前 2 秒必须有强钩子文案，字幕采用逐词高亮，背景音乐在第 8 秒 drop。',
  '为在线课程做 10 秒片头：LOGO 入场、标题、副标题、讲师名 lower-third。风格科技蓝，带轻微粒子动效与音效点。',
  '把本月销售 CSV 转成 30 秒图表动画：柱状图增长、TOP3 产品高亮、结论字幕，结尾给出“下月预测”。输出可复用模板。',
  '将 AI 生成素材（Runway/Pika/可灵）二次剪辑成 18 秒 montage，按“建立场景-冲突-解决-转化”节奏自动加字幕与转场。',
  '制作口播包装：自动把语音转字幕，去除口头禅停顿，加入关键词 emphasis 动画，并导出干净版与社媒花字版两个版本。',
  '生成品牌 logo 动效片尾（6 秒）：logo 线框绘制 -> 发光定格 -> slogan 淡入，导出透明背景 MOV 与普通 MP4 两个格式。'
];

const capWrap = document.getElementById('capability-cards');
capabilities.forEach((text) => {
  const el = document.createElement('article');
  el.className = 'card';
  el.textContent = text;
  capWrap.appendChild(el);
});

document.getElementById('commands').textContent = commands;

const promptWrap = document.getElementById('prompt-list');
prompts.forEach((text) => {
  const el = document.createElement('article');
  el.className = 'prompt';
  el.innerHTML = `<p>${text}</p><button class="copy">复制提示词</button>`;
  el.querySelector('button').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      el.querySelector('button').textContent = '已复制';
      setTimeout(() => { el.querySelector('button').textContent = '复制提示词'; }, 1200);
    } catch {
      el.querySelector('button').textContent = '复制失败';
    }
  });
  promptWrap.appendChild(el);
});
