import { mkdirSync, writeFileSync } from "node:fs";
import { TOPICS } from "../js/nav-data.js";

const CONTENT = {
  "ethics-trust": {
    essence_zh: "伦理的本质是一套指导个人行为的道德原则,信任是投资行业存在的基础——没有信任,客户不会把钱交给别人管理,市场也无法有效运作。",
    exam_pattern_zh: "常考\"下列哪项最能体现伦理原则/职业特征\"这类概念辨析题,选项里常混入\"以自身利益优先\"\"忽视他人不当行为\"等违反伦理直觉的干扰项——正确选项通常与\"服务他人利益、维护市场诚信\"相关。",
    vocabulary: [
      { term_en: "Ethics", meaning_zh: "伦理/道德" },
      { term_en: "Ethical Principles", meaning_zh: "伦理原则" },
      { term_en: "Duplicity", meaning_zh: "欺骗,口是心非" },
      { term_en: "Profession", meaning_zh: "职业(区别于普通行业)" },
      { term_en: "Stakeholders", meaning_zh: "利益相关者" },
      { term_en: "Trust", meaning_zh: "信任" },
      { term_en: "Fiduciary", meaning_zh: "受托人,负有信义义务的人" },
    ],
    mnemonics: [
      { title_zh: "职业三要素记忆法", content_zh: "一个群体要被称为\"职业(profession)\"必须同时满足三点——有专门知识(knowledge)、服务他人(service)、共守准则(code)。三者缺一不可,这也是CFA协会强调\"is a profession\"而非单纯\"is a job\"的原因。" },
    ],
    concepts: [
      { term_en: "Ethics", explain_zh: "一套指导个人行为的道德原则和价值观,用来判断行为的对错。" },
      { term_en: "Common Ethical Principles", explain_zh: "多数社会公认的伦理原则包括:诚实(honesty)、公平/正义(fairness/justice)、勤勉(diligence)、尊重他人权利(respect for the rights of others)——与之相对、被排斥的是欺骗(duplicity)。" },
      { term_en: "Features of a Profession", explain_zh: "\"职业(profession)\"区别于普通行业需同时具备三点:(1) 专门的知识和技能(specialized knowledge and skills),(2) 服务他人(service to others),(3) 成员认同并遵守共同的道德准则(a common code of ethics)。" },
      { term_en: "Role of a Code of Ethics", explain_zh: "道德准则定义了一个群体应有的行为标准,把\"职业\"与单纯的\"生意\"区分开来,向公众/客户传递该职业群体可信赖的信号。" },
      { term_en: "Why Trust Matters in the Investment Industry", explain_zh: "信息不对称(委托人不了解代理人的真实能力/意图)加上资产的无形性(客户把钱托付给别人,自己看不见实际管理过程),使投资行业天然存在利益冲突,必须靠职业道德弥合信任缺口。" },
    ],
    flashcards: [
      { front_en: "What are the three necessary features of a \"profession\"?", back_zh: "专门知识技能 + 服务他人 + 共同遵守的道德准则" },
      { front_en: "What ethical principles do most societies recognize?", back_zh: "honesty, fairness/justice, diligence, respect for others' rights(拒绝duplicity)" },
      { front_en: "Why does the investment profession need trust more than most industries?", back_zh: "信息不对称 + 资产无形,客户无法直接监督受托人的行为" },
    ],
  },
  "code-standards-intro": {
    essence_zh: "道德准则(Code of Ethics)是6条总纲性承诺,职业行为准则(Standards of Professional Conduct)是7大类具体行为规范;职业行为项目(Professional Conduct Program, PCP)是CFA协会执行这套准则的机制。",
    exam_pattern_zh: "常考\"下列哪项属于道德准则六要素之一\"的选项辨析,干扰项经常把\"为雇主/自己谋利\"包装成正确选项,而正确答案总是指向\"客户利益、市场诚信、职业整体形象\"这类超越个人利益的表述;也考PCP的信息来源辨析(年度声明 vs 监考报告 vs 社交媒体监测,分别对应不同类型的违规)。",
    vocabulary: [
      { term_en: "Code of Ethics", meaning_zh: "道德准则" },
      { term_en: "Standards of Professional Conduct", meaning_zh: "职业行为准则" },
      { term_en: "Professional Conduct Program (PCP)", meaning_zh: "职业行为项目(CFA协会的执行/惩戒机制)" },
      { term_en: "Professional Conduct Statement", meaning_zh: "年度职业行为声明" },
      { term_en: "Integrity", meaning_zh: "诚信/正直" },
      { term_en: "Viability", meaning_zh: "(市场的)活力、可持续性" },
      { term_en: "Ultimate benefit of society", meaning_zh: "造福社会(准则强调的终极目标)" },
    ],
    mnemonics: [
      { title_zh: "六要素记忆钩子", content_zh: "利益(客户/职业利益优先)→行为(专业道德行事)→传播(践行并鼓励他人)→市场(促进市场诚信)→能力(维护提升专业能力)→判断(独立职业判断),六个要素分别对应\"利益-行为-传播-市场-能力-判断\"六个关键词。" },
    ],
    concepts: [
      { term_en: "Code of Ethics — Six Components", explain_zh: "(1) 将投资职业的诚信和客户利益置于自身利益之上;(2) 以专业和道德的方式行事(诚信、能力、勤勉、尊重);(3) 践行并鼓励他人遵守职业道德,为职业增光;(4) 促进金融市场的诚信与活力,造福社会;(5) 维护并提升自己的专业能力,并鼓励他人也这样做;(6) 使用合理的谨慎和独立的职业判断。" },
      { term_en: "Standards of Professional Conduct — Seven Categories", explain_zh: "I 职业操守(Professionalism)、II 市场诚信(Integrity of Capital Markets)、III 对客户的责任(Duties to Clients)、IV 对雇主的责任(Duties to Employers)、V 投资分析建议与行动(Investment Analysis, Recommendations, and Actions)、VI 利益冲突(Conflicts of Interest)、VII 作为CFA会员/考生的责任(Responsibilities as a CFA Member or Candidate)。" },
      { term_en: "Professional Conduct Program (PCP)", explain_zh: "CFA协会调查、审议、处罚违反准则行为的执行机制。调查线索来源包括:会员/考生年度自我披露的Professional Conduct Statement(需披露涉及的民事诉讼/刑事调查/书面投诉等)、监考人对考试违规的报告、监测社交媒体/公开渠道发现的考试机密信息泄露等——不包括对候选人日常工作行为的主动监控。" },
    ],
    flashcards: [
      { front_en: "Name 3 of the 6 components of the Code of Ethics.", back_zh: "(任选3个)客户利益优先 / 专业道德行事 / 促进市场诚信 / 维护专业能力 / 独立职业判断 / 践行并鼓励他人遵守" },
      { front_en: "What triggers a CFA Institute Professional Conduct Program inquiry?", back_zh: "年度自我披露声明、监考人报告、社交媒体监测到的考试机密信息泄露等" },
    ],
  },
  "standard-1-professionalism": {
    essence_zh: "准则I管的是从业者最基本的职业操守底线:知法守法、保持独立客观、不做不实陈述、不做有损声誉的不当行为。",
    exam_pattern_zh: "I(C)不实陈述是高频考点,典型陷阱是\"向客户保证某个具体的投资回报率\"——只要是波动性资产,就属于违规;I(B)常考\"第三方全额资助调研出差\"是否违规(是,除非披露或由自己/雇主承担)。",
    vocabulary: [
      { term_en: "Knowledge of the Law", meaning_zh: "知法守法" },
      { term_en: "Dissociate", meaning_zh: "脱离(与违规行为撇清关系)" },
      { term_en: "Independence and Objectivity", meaning_zh: "独立与客观" },
      { term_en: "Misrepresentation", meaning_zh: "不实陈述" },
      { term_en: "Guarantee", meaning_zh: "保证(收益)——违规高发词" },
      { term_en: "Plagiarism", meaning_zh: "抄袭" },
      { term_en: "Misconduct", meaning_zh: "不当行为" },
    ],
    mnemonics: [
      { title_zh: "I准则四小项记忆", content_zh: "法(知法守法)→独(独立客观)→实(不实陈述,强调\"实事求是\")→德(不当行为,强调职业道德底线),对应I(A)-(D)。" },
    ],
    concepts: [
      { term_en: "I(A) Knowledge of the Law", explain_zh: "会员/考生必须了解并遵守适用的法律法规和CFA协会的准则,当适用法律与准则冲突时遵守更严格的一方(the more strict)。发现雇主/同事有违法行为应劝阻,劝阻无效应上报或考虑脱离关系(dissociate),不要求主动举报监管机构(除非法律要求)。" },
      { term_en: "I(B) Independence and Objectivity", explain_zh: "不得接受可能损害独立判断的礼物/好处/报酬;出差/调研由第三方赞助时应自行承担合理费用或事后由本人雇主报销,而非任由第三方全额买单;卖方分析师的薪酬不应与投行业务直接挂钩。" },
      { term_en: "I(C) Misrepresentation", explain_zh: "不得对投资分析、建议、行动或其他职业活动做出虚假或误导性陈述,包括保证客户获得特定收益率(尤其是波动性资产)、抄袭他人研究成果而不注明来源。" },
      { term_en: "I(D) Misconduct", explain_zh: "不得从事涉及欺诈、欺骗或有损职业声誉的职业或个人行为——与投资无关的刑事犯罪如果反映其诚信、能力也会违反本条。" },
    ],
    flashcards: [
      { front_en: "Standard I(A) Knowledge of the Law — what to do when law and the Code conflict?", back_zh: "遵守更严格的一方(the more strict law)" },
      { front_en: "A sell-side analyst's pay is tied directly to investment banking deals — which standard?", back_zh: "I(B) Independence and Objectivity" },
      { front_en: "Guaranteeing a client a specific return on a volatile investment — which standard?", back_zh: "I(C) Misrepresentation" },
    ],
  },
  "standard-2-integrity-markets": {
    essence_zh: "准则II保护的是整个市场的公平交易环境:不利用重大非公开信息交易,不操纵市场。",
    exam_pattern_zh: "常考区分\"利用马赛克理论合法推断\" vs \"利用内幕消息交易\",关键看结论是否依赖某条具体的重大非公开信息;市场操纵题常考\"合法交易策略\"和\"操纵\"的边界——意图(intent)是否在于误导市场参与者是关键判断标准。",
    vocabulary: [
      { term_en: "Material Nonpublic Information (MNPI)", meaning_zh: "重大非公开信息" },
      { term_en: "Mosaic Theory", meaning_zh: "马赛克理论(拼图理论,合法信息拼凑结论)" },
      { term_en: "Market Manipulation", meaning_zh: "市场操纵" },
      { term_en: "Pump and dump", meaning_zh: "拉高出货(信息型操纵典型手法)" },
      { term_en: "Transaction-based manipulation", meaning_zh: "交易型操纵" },
    ],
    mnemonics: [
      { title_zh: "MNPI两要素", content_zh: "判断信息是否违规,同时看\"重大性(material,会影响价格/投资决策)\"和\"非公开性(nonpublic,未向市场披露)\",两者都满足才受II(A)约束,只满足一个不违规。" },
    ],
    concepts: [
      { term_en: "II(A) Material Nonpublic Information", explain_zh: "掌握重大非公开信息时,不得自己利用或导致他人利用该信息进行交易或建议交易。马赛克理论(mosaic theory)例外:通过合法公开信息+非重大信息拼凑出的结论不算违规。" },
      { term_en: "II(B) Market Manipulation", explain_zh: "分为信息型操纵(information-based manipulation,如散布虚假谣言拉高股价后抛售的\"pump and dump\")和交易型操纵(transaction-based manipulation,如制造虚假交易量/价格假象误导市场参与者);基于对市场无效的合理判断进行的合法交易策略不算操纵。" },
    ],
    flashcards: [
      { front_en: "What is mosaic theory, and why doesn't it violate II(A)?", back_zh: "用公开信息+非重大的非公开信息拼凑出投资结论,不依赖单一重大非公开信息,属合法分析" },
      { front_en: "Pump and dump is which kind of market manipulation?", back_zh: "Information-based manipulation(信息型操纵)" },
    ],
  },
  "standard-3-duties-clients": {
    essence_zh: "准则III的核心是客户利益优先——客户 > 雇主 > 自己,并要求公平对待每位客户、了解客户的真实需求、如实报告业绩、守住保密底线。",
    exam_pattern_zh: "III(B)公平对待常考\"分层服务是否违规\"(不违规,只要分层标准提前披露且同层内公平);III(C)适当性常考\"要不要重新评估已有客户的风险承受能力\"(是,发生重大生活变化或长期未更新都要重新评估);III(D)业绩报告常考\"只展示盈利账户/剔除亏损账户\"这类cherry-picking陷阱。",
    vocabulary: [
      { term_en: "Loyalty, Prudence, and Care", meaning_zh: "忠诚、谨慎与关爱" },
      { term_en: "Prudent person / Fiduciary duty", meaning_zh: "受托人义务" },
      { term_en: "Client brokerage / Soft dollars", meaning_zh: "客户佣金/软佣金" },
      { term_en: "Fair Dealing", meaning_zh: "公平对待" },
      { term_en: "Suitability", meaning_zh: "适当性" },
      { term_en: "IPS (Investment Policy Statement)", meaning_zh: "投资政策说明书" },
      { term_en: "Cherry-picking", meaning_zh: "挑拣(只展示对自己有利的数据)" },
      { term_en: "Confidentiality", meaning_zh: "保密义务" },
    ],
    mnemonics: [
      { title_zh: "客户优先顺序口诀", content_zh: "Client > Employer > Self(客户 > 雇主 > 自己)——III(A)的核心判断标准,遇到\"经理人利益 vs 客户利益\"的冲突题,永远选对客户有利的一边。" },
    ],
    concepts: [
      { term_en: "III(A) Loyalty, Prudence, and Care", explain_zh: "客户利益优先于雇主和自身利益(优先顺序:客户 > 雇主 > 自己)。受托人标准(prudent person)要求以合理的技能和谨慎管理客户资产;客户佣金(client brokerage)产生的资源只能用于让客户受益,不能被经理人挪作私用。" },
      { term_en: "III(B) Fair Dealing", explain_zh: "向所有客户公平地传播投资建议和采取投资行动,不能因客户等级不同而在信息发布时点/顺序上厚此薄彼——可以按客户类型分层服务,但同层内必须公平,且分层标准需提前披露。" },
      { term_en: "III(C) Suitability", explain_zh: "为客户建立投资组合前须了解客户的财务状况、投资经验、风险承受能力和投资目标(IPS投资政策说明书);为不特定公众提供的一般性模型组合建议豁免逐一核实适当性的义务,但个性化建议必须匹配客户的IPS。" },
      { term_en: "III(D) Performance Presentation", explain_zh: "展示投资业绩时必须公平、准确、完整,不能选择性披露(cherry-picking)只展示表现好的时段/账户来误导潜在客户。" },
      { term_en: "III(E) Preservation of Confidentiality", explain_zh: "对现有、前任、潜在客户因职业关系获得的信息保密,除非:(1) 信息涉及客户的非法活动,(2) 法律要求披露,(3) 客户本人许可披露。" },
    ],
    flashcards: [
      { front_en: "Priority order when client, employer, and self interests conflict?", back_zh: "Client > Employer > Self" },
      { front_en: "Does Fair Dealing allow tiered client service levels?", back_zh: "允许,但分层标准需提前披露,且同一层级内必须公平对待" },
      { front_en: "When can you disclose confidential client information under III(E)?", back_zh: "客户涉嫌非法活动、法律要求披露、客户本人同意" },
    ],
  },
  "standard-4-duties-employers": {
    essence_zh: "准则IV管的是雇员对雇主的责任:不损害雇主利益、接受第三方报酬要经雇主同意、监督者要落实合规体系。",
    exam_pattern_zh: "IV(A)常考\"离职前的合规准备行为边界\"——自己时间内注册公司/联系监管机构备案通常不违规,但联系现有客户拉业务违规;IV(C)常考\"发现合规体系不足时应该怎么做\"——正确答案通常是\"以书面形式拒绝接受监督职责直至体系完善\",而不是\"辞职\"或\"忽略\"。",
    vocabulary: [
      { term_en: "Loyalty (to employer)", meaning_zh: "对雇主的忠诚" },
      { term_en: "Additional Compensation Arrangements", meaning_zh: "附加薪酬安排" },
      { term_en: "Responsibilities of Supervisors", meaning_zh: "监督责任" },
      { term_en: "Compliance procedures", meaning_zh: "合规程序" },
      { term_en: "Adequate compliance system", meaning_zh: "充分的合规体系" },
    ],
    mnemonics: [
      { title_zh: "两个Loyalty要分清", content_zh: "III(A)的Loyalty是\"对客户\"忠诚(利益冲突时客户优先),IV(A)的Loyalty是\"对雇主\"忠诚(禁止损害雇主利益);题目里出现\"雇主 vs 客户\"的措辞是关键区分信号。" },
    ],
    concepts: [
      { term_en: "IV(A) Loyalty", explain_zh: "在受雇期间不得从事损害雇主利益的行为(如未经同意兼职竞业、带走雇主的客户名单/专有资料);但为跳槽做准备(如注册新公司、以自己的时间做筹备)只要不违反保密和不勾引客户,是允许的;离职前不得联系现有/潜在客户为新雇主拉业务。" },
      { term_en: "IV(B) Additional Compensation Arrangements", explain_zh: "接受第三方(非雇主)提供的可能与雇主利益冲突的额外报酬/好处前,必须事先取得雇主的书面同意(除非有独立的书面协议明确允许)。" },
      { term_en: "IV(C) Responsibilities of Supervisors", explain_zh: "有监督职责的会员/考生须建立合理的合规体系并保证其被执行;若无法建立充分的合规体系,应以书面形式拒绝承担监督职责,直到雇主采纳合理程序为止(不是直接辞职)。单独的道德准则手册应使用通俗易懂的语言,不应与合规细则混在一起。" },
    ],
    flashcards: [
      { front_en: "An employee registers a new company on their own time while still employed — does this violate IV(A)?", back_zh: "不一定,只要在自己的时间做、不勾引客户、不违反保密,通常不违规" },
      { front_en: "A supervisor discovers the firm's compliance system is inadequate — what should they do?", back_zh: "以书面形式拒绝承担监督职责,直到雇主采纳合理的合规程序" },
    ],
  },
  "standard-5-investment-analysis": {
    essence_zh: "准则V管的是投资建议产出的全过程:先有合理依据、再准确沟通、最后留存记录。",
    exam_pattern_zh: "常考\"没有留存工作底稿,即便结论正确是否违规\"(仍然违规,V(C)要求过程留痕,与结论对错无关);V(B)常考混淆\"事实\"与\"分析师个人观点\"未加区分披露的情形。",
    vocabulary: [
      { term_en: "Diligence and Reasonable Basis", meaning_zh: "尽职调查与合理依据" },
      { term_en: "Reasonable and adequate basis", meaning_zh: "合理且充分的依据" },
      { term_en: "Fact vs Opinion", meaning_zh: "事实与观点" },
      { term_en: "Record Retention", meaning_zh: "记录保存" },
      { term_en: "Investment process", meaning_zh: "投资流程" },
    ],
    mnemonics: [
      { title_zh: "V准则三步走", content_zh: "先有依据(V-A尽调)→再沟通(V-B告知客户事实与局限)→留痕迹(V-C记录保存),对应投资建议从产生到留证的完整链条。" },
    ],
    concepts: [
      { term_en: "V(A) Diligence and Reasonable Basis", explain_zh: "投资分析、建议、行动必须有充分的调查和合理依据支撑,不能依赖未经核实的二手研究或道听途说。" },
      { term_en: "V(B) Communication with Clients and Prospective Clients", explain_zh: "向客户披露投资过程的基本特征和局限性,区分事实(fact)与观点(opinion),及时告知影响投资组合的重大变化(如分析师覆盖变化、投资流程的实质性调整)。" },
      { term_en: "V(C) Record Retention", explain_zh: "会员/候选人应保存支撑其投资分析/建议/行动的相关记录,作为客户和雇主的共同财产;CFA协会建议至少保存7年(以当地法律法规孰严为准)。没有记录支持的建议,在事后审查中视为不合规。" },
    ],
    flashcards: [
      { front_en: "A recommendation turns out correct but has no supporting records — which standard is violated?", back_zh: "V(C) Record Retention(即使结论正确,过程无记录仍违规)" },
      { front_en: "How long does CFA Institute recommend retaining records?", back_zh: "至少7年(以当地法规更严格的规定为准)" },
    ],
  },
  "standard-6-conflicts-interest": {
    essence_zh: "准则VI管的是利益冲突:充分披露、客户交易优先于个人交易、转介费要说清楚。",
    exam_pattern_zh: "VI(B)常考\"顾问跟客户一起持有同一头寸/用轮流分配方式分配交易\"是否违规——如果分配方式导致顾问自己的成交经常优先于客户,即使不是每次都优先,也违反VI(B);VI(C)常考\"是否需要披露转介费的具体金额\"(不需要具体金额,但必须披露安排本身)。",
    vocabulary: [
      { term_en: "Disclosure of Conflicts", meaning_zh: "利益冲突披露" },
      { term_en: "Priority of Transactions", meaning_zh: "交易优先顺序(个人交易 vs 客户交易)" },
      { term_en: "Referral Fees", meaning_zh: "转介费" },
      { term_en: "Front running", meaning_zh: "抢先交易(利用客户订单信息先于客户下单,是VI(B)高发违规场景)" },
    ],
    mnemonics: [
      { title_zh: "利益冲突三部曲", content_zh: "先披露(VI-A让对方知情)→让优先(VI-B客户永远排在个人前面)→说清楚转介安排(VI-C转介费必须披露存在)。" },
    ],
    concepts: [
      { term_en: "VI(A) Disclosure of Conflicts", explain_zh: "充分、清晰地向雇主、客户、潜在客户披露可能损害独立客观性的重大利益冲突(如持有所推荐证券的头寸、与发行人的商业关系),披露要足够显著,让接收方能够评估其重要性。" },
      { term_en: "VI(B) Priority of Transactions", explain_zh: "客户交易和雇主交易应优先于会员/候选人的个人交易;个人与客户共同持有相同头寸不必然违规,但员工自己的交易不能对客户利益产生不利影响,也不能利用交易分配程序让自己的成交价格系统性优于客户。" },
      { term_en: "VI(C) Referral Fees", explain_zh: "因推荐客户或业务而从第三方获得报酬或好处,必须向雇主、客户披露该安排的存在及性质——不要求披露具体金额,但要让对方知道存在这种可能影响独立性的安排。" },
    ],
    flashcards: [
      { front_en: "Does holding the same position as your clients automatically violate VI(B)?", back_zh: "不一定,只要个人交易不损害客户利益、不享有优先权,共同持仓本身不违规" },
      { front_en: "Does VI(C) require disclosing the exact amount of a referral fee?", back_zh: "不需要具体金额,但必须披露该转介安排的存在" },
    ],
  },
  "standard-7-responsibilities": {
    essence_zh: "准则VII管两条线:考试/项目行为本身要诚实,对外提及CFA头衔时措辞要真实、不暗示优越性。",
    exam_pattern_zh: "VII(A)常考\"考后在网上讨论考题细节\"是否违规(违规,泄露机密考试内容);VII(B)常考\"某人自称candidate的方式是否恰当\"——准确陈述实际状态通常没问题,夸大通过年数或暗示\"CFA持证人业绩必然更好\"则违规。",
    vocabulary: [
      { term_en: "CFA Program", meaning_zh: "CFA项目" },
      { term_en: "CFA charterholder", meaning_zh: "CFA持证人" },
      { term_en: "CFA candidate", meaning_zh: "CFA考生" },
      { term_en: "Reference to CFA designation", meaning_zh: "对CFA头衔的引用" },
    ],
    mnemonics: [
      { title_zh: "VII准则两条线", content_zh: "一条管\"考试行为本身\"(VII-A,别作弊别泄题),一条管\"怎么对外说自己是CFA\"(VII-B,别夸大别暗示优越性)。" },
    ],
    concepts: [
      { term_en: "VII(A) Conduct as Participants in CFA Institute Programs", explain_zh: "不得从事损害CFA考试/项目诚信的行为,如泄露考试机密内容、代考、违反考场规则、诋毁考试有效性等;考后在社交媒体讨论具体题目内容也违规。" },
      { term_en: "VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program", explain_zh: "提及CFA会员资格/CFA头衔/candidate身份时,措辞必须真实、不得暗示优于其他会员或保证投资业绩更好;candidate身份的正确表述是\"CFA Level II candidate\"这类准确陈述,通过考试的年数应如实陈述而非夸大。" },
    ],
    flashcards: [
      { front_en: "Discussing specific exam questions online after the test — which standard?", back_zh: "VII(A) Conduct as Participants in CFA Institute Programs" },
      { front_en: "Implying \"as a CFA charterholder, my performance must be better\" — which standard?", back_zh: "VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program" },
    ],
  },
  "gips": {
    essence_zh: "GIPS是为了防止机构挑拣最好看的账户/时段来误导潜在客户,为投资业绩的计算和展示提供全球统一、可比、完整披露的自愿标准。",
    exam_pattern_zh: "常考\"composite必须包含哪些账户\"(所有满足该策略定义的实际、收费、全权委托账户,不含非全权委托),以及\"verification是对公司还是对某个composite/基金进行\"(对整个公司,不是针对单个composite或基金)——这两个是最容易设反向干扰项的地方。",
    vocabulary: [
      { term_en: "GIPS (Global Investment Performance Standards)", meaning_zh: "全球投资业绩标准" },
      { term_en: "Composite", meaning_zh: "(业绩)组合" },
      { term_en: "Discretionary account", meaning_zh: "全权委托账户" },
      { term_en: "Verification", meaning_zh: "(第三方)验证" },
      { term_en: "Claim of compliance", meaning_zh: "合规声明" },
    ],
    mnemonics: [
      { title_zh: "GIPS三件套", content_zh: "目的记\"防止挑数据\",组合记\"全权委托账户按策略打包、一个不能少\",验证记\"验证对象是整个公司、验证人必须是外部第三方\"。" },
    ],
    concepts: [
      { term_en: "Purpose of GIPS", explain_zh: "为投资业绩的计算和展示提供全球统一、可比、公平完整披露的行业自愿标准,防止机构挑拣最好看的账户/时段来误导潜在客户(cherry-picking的系统性解决方案)。" },
      { term_en: "Composite", explain_zh: "按相似的投资授权/目标/策略汇总而成的一组实际、收费、全权委托账户的业绩表现;要求把所有满足该策略定义的账户都纳入,不能只挑表现好的账户,也不含非全权委托账户(non-discretionary)。" },
      { term_en: "Verification", explain_zh: "针对整个公司层面进行,而非针对单个composite或基金;必须由独立的第三方机构执行,公司不能自我验证。验证证明该公司整体上是否符合GIPS的组合构建和披露要求,但不保证具体某条业绩数字的准确性。" },
    ],
    flashcards: [
      { front_en: "What accounts must a GIPS composite include?", back_zh: "所有采用相同投资授权/目标/策略的实际、收费、全权委托账户(不含非全权委托)" },
      { front_en: "At what level is GIPS verification performed?", back_zh: "整个公司层面,不是针对单个composite或基金,且必须由独立第三方执行" },
    ],
  },
};

for (const topic of TOPICS) {
  const dir = `topics/${topic.id}`;
  mkdirSync(dir, { recursive: true });

  const content = CONTENT[topic.id];
  const meta = {
    id: topic.id,
    title_zh: topic.title_zh,
    title_en: topic.title_en,
    essence_zh: content.essence_zh,
    exam_pattern_zh: content.exam_pattern_zh,
    vocabulary: content.vocabulary,
    mnemonics: content.mnemonics,
    concepts: content.concepts,
    flashcards: content.flashcards,
  };
  writeFileSync(`${dir}/meta.js`, `window.TOPIC_META = ${JSON.stringify(meta, null, 2)};\n`);
  writeFileSync(`${dir}/questions.js`, "window.TOPIC_QUESTIONS = [];\n");

  const html = `<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <title>${topic.title_zh} · CFA L1 职业道德</title>
  <link rel="stylesheet" href="../../css/style.css" />
</head>
<body>
  <div class="site-header"><a href="../../index.html">&larr; CFA L1 · 职业道德</a></div>
  <div class="page" id="topic-root"></div>
  <script src="meta.js"></script>
  <script src="questions.js"></script>
  <script type="module">
    import { renderTopicPage } from "../../js/topic-page.js";
    import { renderFlashcards } from "../../js/flashcard.js";
    import { renderQuiz } from "../../js/quiz.js";

    const root = document.getElementById("topic-root");
    const { flashcardContainer, quizContainer } = renderTopicPage(root, window.TOPIC_META, window.TOPIC_QUESTIONS);
    renderFlashcards(flashcardContainer, window.TOPIC_META.flashcards, window.TOPIC_META.id);
    renderQuiz(quizContainer, window.TOPIC_QUESTIONS, window.TOPIC_META.id);
  </script>
</body>
</html>
`;
  writeFileSync(`${dir}/index.html`, html);
  console.log(`scaffolded ${dir}`);
}
