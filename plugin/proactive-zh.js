// Local, deterministic Chinese glosses for proactive skill candidates.
// This is a reviewed bilingual glossary plus token/phrase replacement, not
// machine translation. It never calls a model or network service and never
// forwards candidate text anywhere.

const ZH_NAME_MAP = Object.freeze({
  "receiving code review": "接收代码评审",
  "requesting code review": "发起代码评审",
  "code audit": "代码安全审计",
  "dev expert": "编程专家",
  "dev expert pro": "编程专家 Pro",
  "dev god": "编程大神",
  "systematic debugging": "系统化调试",
  "test driven development": "测试驱动开发",
  "brainstorming": "头脑风暴",
  "writing plans": "编写实施计划",
  "executing plans": "执行实施计划",
  "verification before completion": "完成前验证",
  "delivery no pseudoblock": "交付前自检",
  "finishing a development branch": "收尾开发分支",
  "using superpowers": "技能使用总则",
  "using git worktrees": "使用 Git 工作树",
  "dispatching parallel agents": "并行分派子代理",
  "subagent driven development": "子代理驱动开发",
  "find skills": "发现技能",
  "skill airlock": "技能气闸",
  "skill scout": "技能侦察",
  "pptx": "PPT 演示文稿",
  "ppt master": "演示文稿大师",
  "office pptx": "Office 演示文稿",
  "xlsx": "Excel 电子表格",
  "office xlsx": "Office 电子表格",
  "docx": "Word 文档",
  "office docx": "Office 文档",
  "pdf": "PDF 文档",
  "documents": "文档处理",
  "office": "Office 办公套件",
  "bcdp browser": "可见浏览器操作",
  "browser automation": "浏览器与桌面自动化",
  "computer use": "电脑操作",
  "code security": "代码安全",
  "api security": "API 安全评估",
  "mobile reverse": "移动端逆向",
  "reverse engineering": "逆向工程",
  "malware analysis": "恶意软件分析",
  "digital forensics": "数字取证",
  "threat hunting": "威胁狩猎",
  "threat intelligence": "威胁情报",
  "supply chain security": "供应链安全",
  "database security": "数据库安全",
  "cloud k8s": "云与 Kubernetes 安全",
  "windows ad": "Windows AD 安全",
  "wifi wireless": "Wi-Fi 与无线安全",
  "hardware security": "硬件安全",
  "firmware pentest": "固件渗透测试",
  "radio sdr": "无线信号与 SDR",
  "ot ics": "OT / ICS 安全",
  "protocol reverse": "协议逆向",
  "ghidra reverse": "Ghidra 逆向",
  "ida reverse": "IDA 逆向",
  "radare2": "radare2 逆向",
  "binary ninja reverse": "Binary Ninja 逆向",
  "binary diff": "二进制差分",
  "dotnet reverse": ".NET 逆向",
  "go rust reverse": "Go / Rust 逆向",
  "js reverse": "JavaScript 逆向",
  "js reverse mcp": "JavaScript 逆向调试",
  "dsl vm reverse": "DSL / 虚拟机逆向",
  "android apk reverse": "Android APK 逆向",
  "frida hook": "Frida 注入调试",
  "patch diff exploit": "补丁差分分析",
  "pwn chain": "漏洞利用链",
  "frontend design": "前端界面设计",
  "huashu design": "花叔设计",
  "huashu excel": "花叔 Excel 分析",
  "huashu nuwa": "女娲技能生成",
  "diagram generator": "图表生成",
  "docs generator": "技术文档生成",
  "humanizer": "自然文风改写",
  "web design": "网页设计",
  "web artifact builder": "网页原型构建",
  "ui ux pro max": "UI / UX 设计",
  "slides studio": "幻灯片工作室",
  "slides pro": "幻灯片 Pro",
  "deck designer": "幻灯片设计师",
  "slide hero": "幻灯片助手",
  "bug triage kit": "缺陷分诊工具包",
  "debug helper": "调试助手",
  "code review": "代码评审",
  "debugging": "调试",
  "troubleshooting": "故障排查",
});

const ZH_WORDS = Object.freeze({
  code: "代码", coding: "编程", programming: "编程", developer: "开发者", development: "开发",
  dev: "开发", software: "软件", engineering: "工程", reverse: "逆向", debug: "调试",
  debugging: "调试", bug: "Bug", bugs: "Bug", fix: "修复", fixing: "修复", troubleshoot: "排查",
  troubleshooting: "故障排查", error: "错误", errors: "错误", audit: "审计", review: "评审",
  reviews: "评审", security: "安全", vulnerability: "漏洞", vulnerabilities: "漏洞",
  pentest: "渗透测试", penetration: "渗透", testing: "测试", test: "测试", quality: "质量",
  assurance: "保障", automation: "自动化", automated: "自动化", browser: "浏览器",
  computer: "电脑", use: "使用", using: "使用", mobile: "移动端", android: "Android",
  apk: "APK", ios: "iOS", windows: "Windows", macos: "macOS", linux: "Linux", web: "网页",
  frontend: "前端", backend: "后端", fullstack: "全栈", full: "全栈", stack: "技术栈",
  design: "设计", designer: "设计师", ui: "UI", ux: "UX", graphic: "平面", image: "图像",
  images: "图像", video: "视频", videos: "视频", audio: "音频", media: "媒体", art: "艺术",
  slides: "幻灯片", slide: "幻灯片", deck: "幻灯片", decks: "幻灯片",
  pro: "Pro", studio: "工作室", hero: "助手", presentation: "演示文稿", presentations: "演示文稿",
  powerpoint: "PowerPoint", ppt: "PPT", pptx: "PPT", excel: "Excel", xlsx: "Excel",
  spreadsheet: "电子表格", spreadsheets: "电子表格", table: "表格", tables: "表格",
  doc: "文档", docs: "文档", document: "文档", documents: "文档", documentation: "文档",
  word: "Word", docx: "Word", pdf: "PDF", markdown: "Markdown", writer: "写作助手",
  writing: "写作", write: "写作", copy: "文案", copywriting: "文案写作", editing: "编辑",
  edit: "编辑", proofreading: "校对", translator: "翻译助手", translate: "翻译",
  translation: "翻译", translating: "翻译", localization: "本地化", multilingual: "多语言",
  language: "语言", research: "调研", search: "搜索", searching: "搜索", finder: "查找",
  find: "查找", insights: "洞察", analysis: "分析", analytics: "数据分析", data: "数据",
  database: "数据库", sql: "SQL", visualization: "可视化", dashboard: "仪表盘", chart: "图表",
  charts: "图表", report: "报告", reports: "报告", reporting: "报告", summary: "总结",
  summarization: "总结", meeting: "会议", meetings: "会议", notes: "笔记", note: "笔记",
  planner: "规划助手", planning: "规划", plan: "计划", plans: "计划", schedule: "日程",
  scheduling: "排期", task: "任务", tasks: "任务", project: "项目", projects: "项目",
  management: "管理", manager: "管理", time: "时间", travel: "旅行", trip: "行程",
  itinerary: "行程", guide: "指南", learning: "学习", study: "学习", skills: "技能",
  skill: "技能", education: "教育", exam: "考试", flashcards: "记忆卡片", flashcard: "记忆卡片",
  memory: "记忆", knowledge: "知识", base: "库", workflow: "工作流", workflows: "工作流",
  tool: "工具", tools: "工具", kit: "工具包", helper: "助手", expert: "专家", master: "大师",
  analyst: "分析师", triage: "分诊",
  assistant: "助手", agent: "代理", agents: "代理", team: "团队", parallel: "并行",
  dispatch: "分派", dispatching: "分派", subagent: "子代理", driven: "驱动", executor: "执行器",
  executing: "执行", execution: "执行", verification: "验证", verify: "验证", completion: "完成",
  delivery: "交付", git: "Git", github: "GitHub", worktree: "工作树", worktrees: "工作树",
  branch: "分支", finishing: "收尾", receiving: "接收", requesting: "发起", request: "请求",
  response: "响应", codebase: "代码库", refactor: "重构", refactoring: "重构", standards: "规范",
  style: "风格", format: "格式", formatting: "格式化", template: "模板", templates: "模板",
  content: "内容", source: "来源", file: "文件", files: "文件", folder: "文件夹", folders: "文件夹",
  text: "文本", string: "字符串", json: "JSON", yaml: "YAML", xml: "XML", api: "API", cli: "CLI",
  mcp: "MCP", ai: "AI", llm: "LLM", prompt: "提示词", prompts: "提示词", chat: "聊天",
  session: "会话", sessions: "会话", issue: "问题", issues: "问题", tracker: "跟踪",
  tracking: "跟踪", scanner: "扫描器", scanning: "扫描", exploit: "漏洞利用",
  exploitation: "漏洞利用", malware: "恶意软件", forensics: "取证", digital: "数字",
  threat: "威胁", hunting: "狩猎", intelligence: "情报", supply: "供应", chain: "链",
  cloud: "云", container: "容器", containers: "容器", kubernetes: "Kubernetes",
  k8s: "Kubernetes", docker: "Docker", network: "网络", wireless: "无线", wifi: "Wi-Fi",
  radio: "无线", sdr: "SDR", hardware: "硬件", firmware: "固件", embedded: "嵌入式",
  protocol: "协议", protocols: "协议", binary: "二进制", diff: "差分", patch: "补丁",
  dotnet: "NET", ghidra: "Ghidra", ida: "IDA", radare: "radare", ninja: "Ninja", frida: "Frida",
  hook: "注入", hooking: "注入", dsl: "DSL", vm: "虚拟机", pwn: "漏洞利用", aws: "AWS",
  azure: "Azure", gcp: "GCP", ad: "AD", active: "活动", directory: "目录", identity: "身份",
  federation: "联邦", email: "邮件", mail: "邮件", newsletter: "邮件简报", communication: "沟通",
  office: "Office", productivity: "效率", calendar: "日历", diagram: "图表", diagrams: "图表",
  flowchart: "流程图", mermaid: "Mermaid", generator: "生成器", generate: "生成",
  building: "构建", build: "构建", create: "创建", creating: "创建", convert: "转换",
  converting: "转换", merge: "合并", split: "拆分", visual: "视觉", theme: "主题", color: "颜色",
  typing: "打字", voice: "语音", speech: "语音", read: "阅读", aloud: "朗读", tts: "语音合成",
  screenshot: "截图", capture: "捕获", remote: "远程", local: "本地", desktop: "桌面",
  system: "系统", admin: "管理", settings: "设置", config: "配置", custom: "自定义",
  extension: "扩展", plugin: "插件", plugins: "插件", bundle: "组合包", app: "应用", apps: "应用",
  site: "站点", website: "网站", page: "页面", landing: "落地页", prototype: "原型",
  wireframe: "线框图", slideshow: "幻灯片", humanizer: "文风润色", nuwa: "女娲", huashu: "花叔",
  discovery: "发现", recommendation: "推荐", optimizer: "优化器", optimize: "优化",
  optimization: "优化", performance: "性能", profiler: "性能分析", monitor: "监控",
  monitoring: "监控", logging: "日志", log: "日志", debugger: "调试器", unit: "单元",
  integration: "集成", e2e: "端到端", question: "问题", answer: "回答", html: "HTML", css: "CSS",
  javascript: "JavaScript", typescript: "TypeScript", python: "Python", react: "React", vue: "Vue",
  node: "Node", next: "Next", go: "Go", rust: "Rust", java: "Java", kotlin: "Kotlin", swift: "Swift",
  php: "PHP", ruby: "Ruby", shell: "Shell", bash: "Bash", powershell: "PowerShell",
  terminal: "终端", command: "命令", commands: "命令", shortcut: "快捷键", shortcuts: "快捷键",
  keyboard: "键盘", keybindings: "快捷键", cheat: "速查", cheatsheet: "速查表", sheet: "表",
  sheets: "表", notion: "Notion", obsidian: "Obsidian",
  for: "用于", with: "并", and: "和", or: "或", to: "以", the: "", a: "", an: "",
  in: "在", of: "的", from: "从", into: "转为", on: "", by: "通过", as: "作为",
  when: "当", if: "如果", that: "", this: "此", your: "你的", you: "你",
  any: "任何", all: "所有", only: "仅", before: "之前", after: "之后",
});

const ZH_PHRASES = [
  ["create and edit", "创建和编辑"], ["build and edit", "构建和编辑"],
  ["read and extract", "读取和提取"], ["help you", "帮助你"], ["helps you", "帮助你"],
  ["helps with", "帮助处理"], ["anything touching", "任何涉及"], ["use when the user", "当用户"],
  ["use when", "适用场景："], ["use for", "适用于"], ["use to", "用于"],
  ["powerpoint presentations", "PowerPoint 演示文稿"], ["presentation decks", "演示文稿"],
  ["slide decks", "演示文稿"], ["slide deck", "演示文稿"], ["from an outline", "根据大纲"],
  ["build slide decks", "构建演示文稿"], ["create slide decks", "创建演示文稿"],
  ["build and edit slide decks", "构建和编辑演示文稿"], ["speaker notes", "演讲者备注"],
  ["slide content", "幻灯片内容"], ["code review", "代码评审"], ["code audit", "代码审计"],
  ["security audit", "安全审计"], ["vulnerability scanning", "漏洞扫描"],
  ["penetration testing", "渗透测试"], ["bug fixing", "Bug 修复"], ["error analysis", "错误分析"],
  ["image generation", "图像生成"], ["task planning", "任务规划"], ["project management", "项目管理"],
  ["time management", "时间管理"], ["knowledge base", "知识库"], ["note taking", "笔记整理"],
  ["meeting notes", "会议纪要"], ["web research", "网络调研"], ["literature review", "文献综述"],
  ["market research", "市场调研"], ["competitive analysis", "竞品分析"],
  ["data analysis", "数据分析"], ["data visualization", "数据可视化"],
  ["machine learning", "机器学习"], ["artificial intelligence", "人工智能"],
  ["static analysis", "静态分析"], ["digital forensics", "数字取证"], ["threat hunting", "威胁狩猎"],
  ["threat intelligence", "威胁情报"], ["reverse engineering", "逆向工程"],
  ["malware analysis", "恶意软件分析"], ["supply chain security", "供应链安全"],
  ["cloud security", "云安全"], ["web automation", "网页自动化"], ["desktop automation", "桌面自动化"],
  ["source code", "源代码"], ["pull request", "拉取请求"], ["repository", "代码仓库"],
  ["web pages", "网页"], ["web applications", "网页应用"], ["single page", "单页"],
  ["step by step", "逐步"], ["best practices", "最佳实践"], ["common issues", "常见问题"],
  ["untrusted data", "不可信数据"], ["when encountering", "在遇到"],
  ["before proposing fixes", "在提出修复之前"], ["test failure", "测试失败"],
  ["unexpected behavior", "异常行为"], ["user explicitly", "用户明确"],
  ["create, edit, inspect, or convert", "创建、编辑、检查或转换"],
  ["create, read, edit, and validate", "创建、读取、编辑并校验"],
  ["create, read, edit, inspect, or convert", "创建、读取、编辑、检查或转换"],
  ["create, read, edit, validate, and render", "创建、读取、编辑、校验并渲染"],
  ["use before tasks", "在任务开始前使用"], ["adding a skill", "添加技能"],
  ["materially improve the result", "明显改善结果"], ["does not genuinely help", "不会带来实际帮助"],
];

function hasCjk(text) {
  return /[\u3400-\u9fff]/.test(String(text ?? ""));
}

function zhKey(text) {
  return String(text ?? "").toLowerCase().replace(/[._-]+/g, " ").replace(/\s+/g, " ").trim();
}

function chineseTitleFromDescription(description) {
  const raw = String(description ?? "").replace(/<[^>]*>/g, " ").replace(/[*`_#>]+/g, " ").replace(/\s+/g, " ").trim();
  if (!raw || !hasCjk(raw)) return "";
  const first = raw.search(/[\u3400-\u9fff]/);
  if (first > 8) return "";
  let candidate = raw.slice(first).split(/[。.!！?？:：;；(\（\[【/\n]/)[0].trim();
  candidate = candidate.replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, "");
  if (candidate.length > 22) candidate = candidate.slice(0, 22).trim() + "…";
  return hasCjk(candidate) ? candidate : "";
}

function joinZhParts(parts) {
  let out = "";
  for (const raw of parts) {
    const part = String(raw ?? "").trim();
    if (!part) continue;
    if (!out) { out = part; continue; }
    const last = out[out.length - 1];
    const firstChar = part[0];
    const joinSpace = !(hasCjk(last) && hasCjk(firstChar))
      && !(/[（(【\[,，、：:/-]/.test(last) || /[）)\]】,，、。.!！?？]/.test(firstChar));
    out += joinSpace ? ` ${part}` : part;
  }
  return out.replace(/\s+([，。；：、！？）】])/g, "$1").replace(/([（【])\s+/g, "$1").trim();
}

export function chineseSkillName(name, description = "") {
  const raw = String(name ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
  if (!raw) return "";
  if (hasCjk(raw)) return raw;
  const key = zhKey(raw);
  if (ZH_NAME_MAP[key]) return ZH_NAME_MAP[key];
  const fromDescription = chineseTitleFromDescription(description);
  if (fromDescription) return fromDescription;
  const parts = raw.split(/[-_.\s]+/).filter(Boolean);
  if (parts.length === 0) return raw;
  let translated = 0;
  const mapped = parts.map((part) => {
    const lower = part.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(ZH_WORDS, lower)) { translated += 1; return ZH_WORDS[lower]; }
    return part;
  });
  if (translated === 0) return raw;
  const out = joinZhParts(mapped);
  return out.length > 32 ? out.slice(0, 31) + "…" : out;
}

export function chineseSkillDescription(description, name = "") {
  const raw = String(description ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/</g, "‹").replace(/>/g, "›").replace(/\s+/g, " ").trim().slice(0, 420);
  if (!raw) return chineseSkillName(name, "");
  if (hasCjk(raw)) return raw;
  let text = raw;
  let translated = 0;
  for (const [from, to] of [...ZH_PHRASES].sort((a, b) => b[0].length - a[0].length)) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(escaped, "gi");
    if (pattern.test(text)) {
      translated += 1;
      text = text.replace(new RegExp(escaped, "gi"), to);
    }
  }
  text = text.replace(/[A-Za-z][A-Za-z'-]*/g, (word) => {
    const lower = word.toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(ZH_WORDS, lower)) return word;
    translated += 1;
    return ZH_WORDS[lower];
  });
  if (translated === 0) return raw;
  let out = text.replace(/\s+/g, " ").replace(/\s+([，。；：、！？）】,.!?;:])/g, "$1").replace(/([（【])\s+/g, "$1").replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g, "$1").trim();
  out = out.replace(/\.$/, "。").replace(/\?$/, "？").replace(/!$/, "！");
  if (out.length > 220) out = out.slice(0, 219) + "…";
  return out;
}
