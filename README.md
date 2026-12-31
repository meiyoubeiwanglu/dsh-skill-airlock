<div align="center">
  <img src="plugin/icon.svg" width="88" height="88" alt="Skill Airlock 图标">
  <h1>Skill Airlock · 技能气闸</h1>
  <p><strong>先已装、再市场；审计通过才开闸，用完排空。</strong><br>让 DeepSeek Harness 按需借力公开技能市场，又不把不可信代码装进你的环境。</p>
  <p>
    <a href="https://www.npmjs.com/package/dsh-skill-airlock"><img src="https://img.shields.io/npm/v/dsh-skill-airlock.svg?style=flat-square&label=npm&color=35628c" alt="npm 版本"></a>
    <a href="https://www.npmjs.com/package/dsh-skill-airlock"><img src="https://img.shields.io/npm/dm/dsh-skill-airlock.svg?style=flat-square&label=downloads&color=35628c" alt="npm 月下载量"></a>
    <a href="https://github.com/meiyoubeiwanglu/dsh-skill-airlock/releases"><img src="https://img.shields.io/github/v/release/meiyoubeiwanglu/dsh-skill-airlock.svg?style=flat-square&label=release&color=35628c" alt="GitHub Release"></a>
    <img src="https://img.shields.io/badge/DSH-%5E0.4.0--rc.1-2f7d6d.svg?style=flat-square" alt="适配 DSH 0.4">
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-35628c.svg?style=flat-square" alt="MIT License"></a>
  </p>
  <p>
    <a href="#快速开始"><b>快速开始</b></a> ·
    <a href="#界面">界面预览</a> ·
    <a href="#工作方式">工作方式</a> ·
    <a href="#功能一览">功能</a> ·
    <a href="#安全边界">安全边界</a> ·
    <a href="#更新日志">更新日志</a>
  </p>
</div>

---

Skill Airlock（技能气闸）是 **DeepSeek Harness（DSH）插件 + 随包技能**：它先判断「加一个技能能不能让结果更好」，再查已装技能、检索公开技能市场（ClawHub / skills.sh / SkillPie），只把**通过口碑门槛、独立静态审计与逐文件复核**的候选放进隔离舱临时使用——**不安装、不注册、不自动执行下载的代码**。也可以在设置里开启独立的**主动推荐模式**：输入停顿后在本地提取能力关键词，在输入框上方推荐 3–5 个技能；点击只把带图标的技能标识追加到输入末尾，不会自动安装或激活。

<table>
<tr>
<td align="center" width="33%">🎯<br><strong>只在有收益时才找技能</strong><br><sub>简单问答、计算、查询直接完成，不为用技能而用技能</sub></td>
<td align="center" width="33%">🛡️<br><strong>不装、不注册、不执行</strong><br><sub>候选只进隔离区，脚本人工读懂后才按正常权限运行</sub></td>
<td align="center" width="33%">🧹<br><strong>用完自动回收</strong><br><sub>保留窗口内可升格长驻留，空闲超时或删除会话即清理</sub></td>
</tr>
</table>

## 界面

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/settings-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/settings-light.png">
    <img src="docs/screenshots/settings-light.png" width="820" alt="技能气闸设置页：主动推荐、推荐准入门槛、探索模式与门槛账本">
  </picture>
  <br>
  <sub><strong>设置 → 技能气闸</strong> · 自动跟随 GitHub 浅色 / 深色主题</sub>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/proactive-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/proactive-light.png">
    <img src="docs/screenshots/proactive-light.png" width="820" alt="主动推荐：输入框上方显示为你推荐的技能胶囊，选中后在输入末尾加入带图标的技能标识">
  </picture>
  <br>
  <sub><strong>主动推荐</strong> · 输入停顿后本地拆解关键词；点击后把技能标识追加到输入末尾，发送后仍遵守原有审计与激活流程</sub>
</p>

<p align="center">
  <img src="docs/screenshots/history-dark.png" width="820" alt="调用历史：按工作区、会话、技能逐级浏览">
  <br>
  <sub><strong>调用历史</strong> · 工作区 → 会话 → 技能记录，可搜索并复用已审计技能</sub>
</p>

设置页与侧边栏「技能气闸」共用同一套设置：主动推荐开关与可调参数、推荐门槛、探索模式、长驻留开关、保留时间，以及按「工作区 → 会话 → 技能记录」逐级浏览的调用历史。主要标题的说明收在信息图标里，悬停或聚焦才展开；窄屏下列表与表单自动改为单列。

<details>
<summary>查看窄屏界面</summary>
<p align="center">
  <img src="docs/screenshots/settings-mobile-dark.png" width="260" alt="窄屏设置页">
  <br>
  <sub><strong>窄屏</strong> · 侧栏同样可用</sub>
</p>
</details>

## 工作方式

```mermaid
flowchart LR
  A[用户任务] --> B{加技能会更好?}
  B -- 否 --> C[直接完成]
  B -- 是 --> D[先查已装技能]
  D -- 够用 --> C
  D -- 有缺口 --> E[检索公开市场]
  E --> F{口碑门槛}
  F -- 不达标 --> G[放弃并说明缺口]
  F -- 达标 --> H[隔离下载 + 独立静态审计]
  H -- BLOCK --> G
  H -- CLEAN / REVIEW --> I[代理逐文件复核]
  I --> J[临时激活 · 仅本会话]
  J --> K[保留窗口内可升格长驻留]
  K --> L[空闲超时 / 删除会话 / 手动清理]
```

> **候选 ≠ 选择，激活 ≠ 使用。** `route` / `scan-installed` 只给出带证据的建议；是否采用要看任务与完整 `SKILL.md`。`activate` 成功也只代表拿到临时使用资格。

主动推荐模式与上述被动路由共存且互不替代：它只根据输入内容提前给出候选，点击推荐会插入表示用户选择的技能标识；随后由被动路由与原有安全流程决定是否加载已装技能，或对市场候选执行隔离、静态审计、逐文件复核与临时激活。

## 功能一览

| 功能 | 说明 |
| --- | --- |
| 收益路由 | 本地判断任务是否值得找技能；标准模式保守，探索模式放宽「是否开始检索」，两者都不降低任何安全门槛 |
| 主动推荐（可选） | 独立开关；输入停顿后在本地提取能力关键词，在输入框上方显示最多 3–5 个推荐。先查当前会话已装技能，不足时才用通用关键词查询市场并继续遵守口碑门槛；点击后以图标 + 名称的技能标识追加到输入末尾，不自动安装、审计或激活 |
| 已装优先（能力卡） | `route` 自动附带 DSH 当前会话技能目录的已装候选与匹配证据；`scan-installed` 合并注册表与磁盘扫描，用磁盘能力卡回填适用场景、禁配边界、交付物与内容哈希，并为磁盘独有技能保留名额。候选只作建议，读完 `SKILL.md` 再决定，缺口才上市场 |
| 三市场检索 | 并发查询 ClawHub、skills.sh、SkillPie；合格候选按下载量、技能级星标/点赞与查询覆盖加权排序 |
| 隔离与独立审计 | 安全解包、哈希校验、路径与体积限制、静态规则检测；市场自带扫描只作旁证 |
| 逐文件复核闸门 | 代理必须读完 `SKILL.md` 与全部代码、主动文本、配置与文本文件才能激活；高危发现不可绕过 |
| 临时激活与保留窗口 | 单次任务结束后先保留（默认 5 分钟），方便改为长驻留；到期自动回收 |
| 长驻留（可选） | 同一会话跨回合复用；默认关闭，开启时需二次风险确认 |
| 回合栏与简介页 | 回合尾部显示临时技能与状态，可查看简介、切换模式、打开原技能页面 |
| 调用历史 | 本机记录按工作区 → 会话 → 技能逐级浏览，可搜索并复用已审计技能 |
| 自动清理与防误伤 | 删除会话前先核验；其他会话仍在用的副本不会被删；重启不会误清理 |
| 设置界面 | 动态保存即时生效；主要标题说明收进信息图标；遵守「减少动态效果」 |

## 快速开始

**要求**：DeepSeek Harness 0.4（`engines.dsh: ^0.4.0-rc.1`，同时覆盖 0.4.0-rc.1 与 0.4.0-rc.2；桌面或 Web profile）、Python 3（仅标准库）。

1. **安装**（任选其一）
   - 插件管理器直接安装 npm 包名：`dsh-skill-airlock`（旧包 `dsh-skill-scout` 停止更新，先移除旧包再安装）
   - 从 [GitHub Releases](https://github.com/meiyoubeiwanglu/dsh-skill-airlock/releases) 下载 `.tgz` / `.zip` 后安装固定版本
   - 本地开发：把 `plugin/` 目录加入插件管理器
2. **按需调整**：打开 **设置 → 技能气闸**，可开启独立的主动推荐模式并调整推荐数量、输入停顿与市场兜底，也可改推荐门槛、探索模式、长驻留与保留时间（默认值即推荐值；主动推荐默认关闭）。
3. **直接提需求**：代理会自行判断是否需要技能。也可以点名，例如「用 skill-airlock 找一个做 PPT 的技能」。

## 更新日志

### 1.9.3 主动推荐模式：本地关键词、输入框推荐与选择标识

- **独立主动模式**：设置页新增「主动推荐」面板，与探索模式、长驻留模式互不替代，默认关闭。可调每次推荐数量（3–5，默认 4）、停止输入后的等待时间（300–3000 毫秒，默认 600），以及已装技能不足时是否查询市场（默认开启）；关闭主动模式后不分析、不请求市场。
- **本地关键词拆解**：输入框有内容并停顿后，随包技能 1.8.0 的本地确定性规则把任务拆解为通用能力关键词（如调试、PPT、表格、翻译、会议纪要）；原始输入只在本地用于匹配，不会出现在推荐结果或市场查询中。继续输入会取消上一次请求，过期的异步响应会被丢弃。
- **先已装、再市场**：先匹配 DSH 当前会话已安装技能，已装候选填满配置数量时完全不查市场；有缺口时才把本地提取的通用能力词发给公开市场，只保留满足当前下载量与星标/点赞门槛的合格候选，沿用原有权重排序，按名称去重后最多显示 3–5 个。
- **输入框上方的推荐条**：显示「为你推荐」与带圆形首字图标的技能胶囊；已安装与市场候选都可悬停查看说明、来源与热度。推荐仅作建议，不会自动安装、隔离、审计或激活任何技能。
- **选择后的内联标识**：点击推荐后，在输入内容末尾写入原子技能引用，显示为「圆形图标 + 技能名」的标识，并标记该推荐已选中；删除标识后选中态自动消失。发送时该标识序列化为明确的用户选择标记：已装技能由代理按正常流程用 `skill` 工具加载；市场候选只代表用户偏好，仍须执行隔离下载、静态审计、逐文件复核与临时激活，不能绕过 `BLOCK` 或口碑门槛。
- **界面预览**：设置页与主动推荐条预览均已更新到 v1.9.3；随包技能升至 1.8.0。数据目录与原有配置字段保持不变。

旧版本（1.9.2、1.9.0、1.8.1、1.8.0 及更早）的更新内容与升级说明见 [GitHub Releases](https://github.com/meiyoubeiwanglu/dsh-skill-airlock/releases)。

## 设置项

| 设置 | 默认 | 说明 |
| --- | --- | --- |
| 推荐下载量 | 1,000 | 低于此值的候选不会自动获得资格（范围 100–10,000,000） |
| 推荐星标 / 点赞 | 20 | 技能级评价门槛；设为 0 表示只按下载量判断 |
| 探索模式 | 关闭 | 放宽「是否开始检索」，不降低准入、审计与复核要求 |
| 主动推荐模式 | 关闭 | 独立的输入框推荐开关；关闭后不分析、不查市场 |
| 推荐数量 | 4 个 | 主动推荐条最多显示的数量，范围 3–5（匹配不足时更少） |
| 输入停顿 | 600 毫秒 | 停止输入后等待多久再分析，范围 300–3000 毫秒 |
| 已装不足时查询市场 | 开启 | 仅当已装不足时用通用关键词查询；关闭后只推荐已装技能、不发起市场请求 |
| 长驻留模式 | 关闭 | 开启需二次风险确认；之后才允许把临时技能设为长驻留 |
| 单次临时保留时间 | 5 分钟 | 任务结束后先保留，范围 1–60 分钟 |
| 长驻留兜底时间 | 1,440 分钟 | 长驻留技能空闲超时后的兜底回收时间 |

## 安全边界

| 会做 | 不会做 |
| --- | --- |
| 只把候选暂存到 `~/.dsh/skill-airlock/quarantine`（沿用旧数据目录时为其内的 `quarantine`） | 不写入任何技能目录、不注册、不安装 |
| 校验文件哈希、拒绝路径穿越与符号链接、限制体积与文件数 | 不执行下载的代码，不自动运行候选脚本 |
| 用独立静态审计 + 代理逐文件复核作为激活门 | 不把「扫描无发现」当作安全证明 |
| 只标记并清理本会话的记录与副本 | 不删除其他会话仍在使用的副本 |
| 历史只保存技能元数据与工作区/会话标签 | 不保存任务正文、消息内容或附件 |
| 主动推荐只在本地拆解输入并用通用能力关键词查询市场 | 不把原始输入、路径、代码片段或密钥发给市场；不自动安装、审计或激活推荐项 |

> 搜索关键词（包括主动推荐提取的通用能力词）会发送给公开市场 API，请不要在需求里放入密钥、客户信息或私有代码。

<details>
<summary><b>数据位置与目录结构</b></summary>

| 路径 | 内容 |
| --- | --- |
| `~/.dsh/skill-airlock/quarantine/<candidate-id>/` | 隔离区候选（`report.json`、`activation.json`、`skill/`） |
| `~/.dsh/skill-airlock/turn-skills.json` | 本机临时技能调用记录（最多 200 条） |
| `plugin/` | DSH 插件：宿主、生命周期、设置界面与内置技能副本 |
| `skill/` | 随包技能源码：`SKILL.md`、Python 工具、安全策略与测试 |
| `dist/` | 历次发布包（npm tarball 与离线压缩包） |

</details>

<details>
<summary><b>开发与测试</b></summary>

```bash
cd plugin && node --test tests/*.test.mjs     # 宿主、客户端与组件行为测试
cd ../skill && python -m unittest discover -s tests   # 技能与审计工具测试
```

更详细的说明见 [插件说明](plugin/README.md)、[技能说明](skill/README.md) 与 [安全策略](skill/references/security-policy.md)。

</details>

## 常见问题

**简单任务会被拖慢吗？** 不会。路由是纯本地判断，问候、基础问答、简单计算、纯查询与推荐清单直接跳过。

**找不到合格技能怎么办？** 代理会说明查过哪些来源、卡在哪个条件，然后改用通用能力完成任务，不会降低门槛。

**长驻留有什么风险？** 它不增加权限，只延长暴露时间；隔离文件在激活后不会每回合重新校验哈希。建议只在确实需要多轮复用时开启。

**如何彻底清理？** 在回合栏或简介页清理单个技能；删除会话会清理该会话的记录；隔离副本在空闲超时后自动回收。

---

<div align="center">
  <sub>MIT License · <a href="https://github.com/meiyoubeiwanglu/dsh-skill-airlock/releases">Releases</a> · <a href="https://www.npmjs.com/package/dsh-skill-airlock">npm</a> · <a href="https://github.com/meiyoubeiwanglu/dsh-skill-airlock/issues">Issues</a></sub>
</div>
