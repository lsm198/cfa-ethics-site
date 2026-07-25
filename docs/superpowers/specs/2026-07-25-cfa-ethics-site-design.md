# CFA L1 职业道德学习小站 — 设计文档

日期: 2026-07-25
状态: 待用户审阅

## 背景与目标

为 CFA Level 1 职业道德(Ethics and Professional Standards)科目做一个轻量、独立的静态 HTML 学习小站,架构与已有的 `/Users/liushiming/cfa-quant-site`(数量方法学习小站)完全一致,两站相互独立、互不依赖,分属两个独立 git 仓库。

目标使用场景与 Quant 站一致:按知识点学习——先看讲解吃透准则条文,翻卡片加深记忆,再做真题自测。职业道德科目的特点是"背准则条文、辨析细微差别"而非计算,所以本站不需要 Quant 站的 TVM 计算器,但对"详细讲解"部分的要求更高:必须覆盖 148 道真题里实际考到的每一个具体知识点(每条准则下的每个字母小项),不能只写到"准则 III 对客户的责任"这一层就停,要展开到"忠诚谨慎关爱、公平对待、适当性、业绩报告真实性、保密"这五个小项分别讲。

## 范围

**第一版做什么:**
- 10 个职业道德知识点的目录框架 + 完整讲解内容(本次直接写好,不留空)
- 每个知识点页面:讲解区块(五段式,同 Quant 站结构)+ 翻卡片区块 + 练习题区块
- 本地 localStorage 记录练习/卡片进度,支持导出/导入 JSON 备份
- 基于用户已有的 `CFA L11000题.docx`(职业道德段落,148 题)+ `职业道德.docx`(148 条 Solution)做一次性半自动导入

**第一版不做(明确排除):**
- 计算器——职业道德科目不涉及数值计算,不需要
- KaTeX/公式渲染——同上,职业道德没有需要排版的数学公式
- 账号系统、后端、数据库——纯静态站,浏览器本地存储
- 跨知识点错题本、构建工具链——与 Quant 站第一版排除项一致

## 技术方案

纯静态 HTML/CSS/JS,零依赖、零构建步骤,与 Quant 站同源代码风格。共用逻辑模块(`progress.js` 纯逻辑、`app.js` localStorage 胶水、`flashcard.js`、`quiz.js`、`topic-page.js`)从 Quant 站移植过来,按本站的数据结构调整,不引入 Quant 站的 KaTeX/计算器相关代码。

### 目录结构

```
cfa-ethics-site/
  index.html                    # 首页:10个知识点导航目录
  css/style.css                 # 复用 Quant 站锁定的柔和蓝灰配色
  js/
    app.js                      # 导航渲染、localStorage 工具、导出/导入(key 改为 cfa-ethics-progress)
    progress.js                 # 纯逻辑,与 Quant 站几乎一致
    flashcard.js                # 翻卡片引擎
    quiz.js                     # 练习/自测引擎
    topic-page.js                # 讲解区块渲染(五段式,无公式渲染逻辑)
    nav-data.js                 # 10 个知识点的 id/中英文标题
  topics/
    ethics-trust/                      index.html + meta.js + questions.js  # 职业道德与信任
    code-standards-intro/              index.html + meta.js + questions.js  # 道德准则与职业行为准则总览
    standard-1-professionalism/        index.html + meta.js + questions.js  # 准则I 职业操守
    standard-2-integrity-markets/      index.html + meta.js + questions.js  # 准则II 市场诚信
    standard-3-duties-clients/         index.html + meta.js + questions.js  # 准则III 对客户的责任
    standard-4-duties-employers/       index.html + meta.js + questions.js  # 准则IV 对雇主的责任
    standard-5-investment-analysis/    index.html + meta.js + questions.js  # 准则V 投资分析、建议与行动
    standard-6-conflicts-interest/     index.html + meta.js + questions.js  # 准则VI 利益冲突
    standard-7-responsibilities/       index.html + meta.js + questions.js  # 准则VII 作为CFA会员/考生的责任
    gips/                               index.html + meta.js + questions.js  # GIPS全球投资业绩标准
  scripts/
    import-ethics-questions.js  # 一次性导入脚本
    serve.js                    # 本地静态服务器(从 Quant 站移植)
  tests/
    progress.test.js
    import-ethics-questions.test.js
    manual/                      # flashcard/quiz 预览页
```

`meta.js`(人工撰写,脚本永不触碰)与 `questions.js`(机器生成,人工永不手改)的分工与 Quant 站完全一致。

### 10 个知识点

直接对应 CFA 官方 Ethics 考纲的 reading/准则划分,MECE:

1. `ethics-trust` — 职业道德与信任(Ethics and Trust in the Investment Profession):什么是道德、伦理原则、为什么这个行业需要信任
2. `code-standards-intro` — 道德准则与职业行为准则总览(Code of Ethics and Standards of Professional Conduct):道德准则六大要素、七大准则总览、职业行为项目(Professional Conduct Program)的结构与执行流程
3. `standard-1-professionalism` — 准则I 职业操守:I(A) 知法守法、I(B) 独立与客观、I(C) 不实陈述、I(D) 不当行为
4. `standard-2-integrity-markets` — 准则II 市场诚信:II(A) 重大非公开信息、II(B) 市场操纵
5. `standard-3-duties-clients` — 准则III 对客户的责任:III(A) 忠诚谨慎关爱、III(B) 公平对待、III(C) 适当性、III(D) 业绩报告真实性、III(E) 保密
6. `standard-4-duties-employers` — 准则IV 对雇主的责任:IV(A) 忠诚、IV(B) 附加薪酬安排、IV(C) 监督责任
7. `standard-5-investment-analysis` — 准则V 投资分析、建议与行动:V(A) 尽职调查与合理依据、V(B) 与客户的沟通、V(C) 记录保存
8. `standard-6-conflicts-interest` — 准则VI 利益冲突:VI(A) 利益冲突披露、VI(B) 交易优先顺序、VI(C) 转介费
9. `standard-7-responsibilities` — 准则VII 作为CFA会员/考生的责任:VII(A) 对CFA项目的行为、VII(B) 对CFA头衔与项目的引用方式
10. `gips` — GIPS全球投资业绩标准:GIPS 的目的、组合(composite)的定义与要求、独立验证(verification)

每个准则类知识点的"详细讲解"(`concepts`)按上面列出的字母小项逐条展开,每条一个独立的 concept 条目(术语 + 中文讲解 + 常见违规情形),不压缩成一段笼统概述——这是本次相比 Quant 站的加强要求。

### 知识点讲解页的内容结构

与 Quant 站一致的五段式,按顺序渲染:

1. **本质**(`essence_zh`)——这个知识点的核心考点一句话概括
2. **详细讲解**(`concepts`)——逐个字母小项展开,中文讲透 + 术语标英文原文 + 典型违规/合规场景对比
3. **高频词汇**(`vocabulary`)——英中对照表,涵盖准则条文关键词(如 soft dollars, front running, safe harbor)和真题高频表达(如 "most likely" / "least likely" / "best describes")
4. **记忆口诀**(`mnemonics`)——针对易混淆的准则(如 I(C)不实陈述 vs IV(A)忠诚 的界限、III(A) vs IV(A) 两个"Loyalty"的区分)给记忆技巧
5. **考试怎么考**(`exam_pattern_zh`)——这个准则常见的出题角度、常见干扰项

内容由我依据 CFA 官方 Ethics 考纲知识直接撰写(不是从 148 题解析里自动抽取,因为职业道德的讲解价值在于条文本身而非题目复述),本次一次性写完全部 10 个知识点,而不是像 Quant 站那样先留空。

### 数据格式(`meta.js` / `questions.js`,结构与 Quant 站一致)

```js
// meta.js
window.TOPIC_META = {
  id: "standard-3-duties-clients",
  title_zh: "对客户的责任",
  title_en: "Duties to Clients",
  essence_zh: "...",
  exam_pattern_zh: "...",
  vocabulary: [{ term_en: "...", meaning_zh: "..." }],
  mnemonics: [{ title_zh: "...", content_zh: "..." }],
  concepts: [
    { term_en: "III(A) Loyalty, Prudence, and Care", explain_zh: "..." }
    // 无 formula 字段——职业道德不需要公式渲染
  ],
  flashcards: [{ front_en: "...", back_zh: "..." }],
};

// questions.js(机器生成)
window.TOPIC_QUESTIONS = [
  {
    id: "imported-001",
    stem_en: "...",
    choices_en: ["A. ...", "B. ...", "C. ..."],
    answer: "B",
    explanation_en: "...",
    explanation_zh: "",
    los: "...",
  },
];
```

`concepts` 条目省略 Quant 站的 `formula` 字段(用不到),`topic-page.js` 移植时去掉公式渲染分支。

### 视觉风格与交互设计

完全复用 Quant 站已锁定的柔和蓝灰配色和交互逻辑(翻卡片、练习反馈、正确率统计、导出/导入备份),不做视觉差异化——用户明确要求"完全一样"。首页标题改为"CFA L1 · 职业道德"。

### 进度存储

与 Quant 站相同的 `localStorage` 方案,`key` 改为 `cfa-ethics-progress`,数据结构不变:

```js
{
  flashcards: { "standard-3-duties-clients-fc-0": { mastered: true } },
  questions:  { "imported-001": { attempts: [{ correct: true, ts: 1690000000 }] } }
}
```

### 内容导入(职业道德 148 题)

已直接用 `textutil` 转换两份源文件验证:`CFA L11000题.docx` 的"职业道德"段落含 148 道题(题干+选项),`职业道德.docx` 含 148 条 `Solution -N-` 解析,按序号一一对应,与 Quant 站的配对方式相同。

**分类到 10 个知识点的方法**(比 Quant 站的纯 LOS 关键词匹配更可靠,分三层信号按优先级尝试):

1. **准则小项命名短语匹配**(主要信号):在解析正文里匹配官方小项名称,如 "Knowledge of the Law" → 准则I、"Loyalty, Prudence, and Care" → 准则III、"Material Nonpublic Information" → 准则II 等。已用真实数据验证:对正文做空白符归一化(把换行/多空格合并成单空格,修复 docx 转换导致的短语跨行断裂问题)后,148 题里 141 题能被这一层直接命中。
2. **"Standard X(Y)" 字面引用兜底**:正文里出现的准则编号引用(如 "Standard I(C)"、"Standard VI(B)")作为第二层信号,覆盖第一层漏掉的、没用官方小项全名但直接点出准则编号的题目。注意 `textutil` 转换会把斜体的罗马数字 "I" 偶尔转成竖线 "|"(如 "Standard |V(A)" 应为 "Standard IV(A)"),兜底规则需要对这种已知的转换伪影做归一化处理,和 Quant 站导入脚本处理 "Solution -/-" 乱码编号是同一类问题。
3. **LOS 关键词兜底**(仅用于第 1-2 层都没匹配到具体准则的通用题):这类题目的 LOS 本身就是"识别道德准则六要素"“描述道德准则在定义职业中的作用"这种不涉及具体准则的总览性提法,直接归入 `code-standards-intro` 或 `ethics-trust`。GIPS 相关的 "composite"(组合)、"verification"(验证)等术语兜底归入 `gips`。

剩余极少数三层都未命中的题目,导入脚本会打印出来供人工判断分类(与 Quant 站"未分类题目打印出来"的做法一致),不强行归类。

## 错误处理

与 Quant 站一致:
- `localStorage` 不可用时降级提示,不阻断其他功能
- `meta.js` 字段缺失时对应区块不渲染,不报错
- 导入脚本遇到无法配对/无法分类的题目时打印警告并跳过,不中断整体导入

## 测试与验证

- `progress.js` 移植后的单元测试(`node --test`)照搬 Quant 站的用例
- 导入脚本的纯函数(分类规则、配对逻辑)补单元测试,覆盖上面提到的空白符归一化、"Standard |V" 类转换伪影归一化
- 148 题批量导入完成后,抽样检查各知识点若干题目的题干/选项/答案/解析配对是否正确,且抽查一遍未分类清单是否需要人工调整分类规则
- 每个知识点页面手动走一遍"讲解 → 翻卡片 → 做题 → 看正确率"完整流程

## 后续可能扩展(明确不在第一版范围)

- 跨知识点错题本
- 更多科目(复用同一套骨架,与 Quant 站的扩展方向一致)
