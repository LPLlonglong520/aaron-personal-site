/* ==========================================================================
 * 站点内容源 · 长期更新只改这个文件
 * --------------------------------------------------------------------------
 * 内容口径以《个人网站内容.docx》为准：章节顺序、五个 AI 项目文案、
 * 16 项王牌技能、教育背景与工作经历分开、持续精进两点。
 * 纯全局变量写法，保证 file:// 直接打开也能运行，无需构建、无需 fetch。
 * 隐私边界：不要写入工号、他人姓名、内部域名/链接、客户名、合同号。
 * ========================================================================== */
window.SITE_DATA = {
  meta: {
    name: '刘佩龙',
    enName: 'Aaron',
    role: 'AI 应用产品经理 / FDE 型全周期负责人',
    tagline: '一个人，跑完 AI 应用的全生命周期',
    subline: '从业务诊断到规模化复制，跨过「纯技术」与「深业务」的边界',
    email: 'peilong.liu@foxmail.com',
    phone: '13336011475',
    city: '杭州',
    updated: '2026-12-30',
    version: 'v3.7'
  },

  /* 首屏关键数字：label / value / unit / note */
  /* 大指标卡 · tone / icon 只控制视觉，不改文案口径
     tone: blue | violet | amber | cyan | green；icon 见 app.js 的 ICONS */
  heroStats: [
    { value: 7, suffix: '年', label: '数字化产品经验', note: '2019 — 至今', tone: 'blue', icon: 'clock' },
    { value: 3, suffix: '年+', label: '企业级 AI 应用落地', note: '从功能交付到体系化建设', tone: 'violet', icon: 'layers' },
    { value: 5, suffix: '个', label: '重点 AI 项目', note: '市场 / 招投标 / 小秘 / 渠道 / 售前', tone: 'amber', icon: 'grid' },
    { value: 100, suffix: '%', label: '一线用户覆盖', note: '数字员工', tone: 'cyan', icon: 'users' },
    { value: 20, suffix: '场', label: 'AI 应用赋能培训', note: '覆盖 32 个区域', tone: 'green', icon: 'board' }
  ],

  /* 一句锚点 + 定位说明（AI 超级个体章节） */
  positioning: {
    eyebrow: '02 / AI 超级个体',
    headline: '不是「会用某个工具」，\n是能独立跑完一条完整链路。',
    quote: '我的核心能力不在于「会用某个工具」，而在于我能够独立跑完一条完整链路：需求盘点、产品设计、研发、测试、运营、培训、数据分析。我不仅跨越了研发、测试、运营的岗位边界，更重要的是跨越了「纯技术」与「深业务」的边界。',
    quoteSource: '— 2026 年 AI 超级个体委员会评语',
    paragraphs: [
      '7 年数字化产品经验，3 年 + 深耕企业级 AI 应用落地，实现从功能交付到体系化建设的进阶。贯通业务全周期，独立主导业务诊断、场景挖掘、需求梳理、路线规划、跨团队推进、落地验证及规模化复制。',
      '把复杂的业务 Know-how 沉淀为 AI 能力：例如把招投标里「全日制定义、证书有效期、5 年含边界」这类专业规则，转成可执行的 JSON Schema 与条件表达式树。'
    ],
    superIndividual: {
      rank: '173',
      total: '近 4000',
      scope: '全公司 AI 超级个体序位',
      centerRank: '第 4 位',
      centerTotal: '营销中心 1000 人中'
    }
  },

  /* 全周期链路：核心叙事 + 交互主线 */
  lifecycle: [
    { no: '01', name: '业务诊断', en: 'DIAGNOSE', desc: '从一线耗时最多的工作切入，先问「这件事值不值得用 AI 做」。', evidence: '过去一个问题从「问出去」到「有人答」要一两个小时，客户就坐在对面等。' },
    { no: '02', name: '场景挖掘', en: 'MAP', desc: '把营销全流程拆成 7 大业务阶段与关键动作，按「抓增量 / 抓质量 / 提能效」排价值优先级。', evidence: '7 大场景 · 25 个 AI 技能，一张图看全营销业务流。' },
    { no: '03', name: '产品设计', en: 'DESIGN', desc: '定义能力边界、输入输出与准入规则，把业务口径写成结构化条件而非提示词里的口号。', evidence: 'JSON Schema、条件表达式树、区间相交判定、命中依据可回溯。' },
    { no: '04', name: 'AI 研发', en: 'BUILD', desc: '以 AI Coding 为主力搭建 Skill、工作流与前端页面，无需等待 IT 排期。', evidence: 'WorkBuddy / Foundry / DEAP / Hermes；行销数字员工全过程无研发及 IT 参与。' },
    { no: '05', name: '测评验收', en: 'VERIFY', desc: '先跑通一条真实用例，再用测试用例集覆盖边界场景，逐条回归。', evidence: '「5 年含」、非全日制排除、证书过期、专业名称变体；生成结果由模板渲染，结论与清单永远对得上。' },
    { no: '06', name: '上线运营', en: 'OPERATE', desc: '看 PV / UV、覆盖率、失败率与「检索 → 下载」转化，用数据反哺规则与知识库。', evidence: '营销 AI 小秘 2026 年 PV 7W+、UV 1100、覆盖率 100%；25 项技能中 16 项 PV 超 1000。' },
    { no: '07', name: '规模化复制', en: 'SCALE', desc: '培训、答疑资产、Skill 资产化，把「个人能力」变成「组织资产」。', evidence: '20 场赋能、8 个区域三军面对面；研发范式被同事复制到渠道伙伴「安小渠」。' }
  ],

  /* 五个重点 AI 项目 · 顺序与文案严格按《个人网站内容.docx》
     三段固定口径：我的职责（duty）/ 员工能力（features）/ 运营效果（results）
     指标（metrics）从文档给出的运营效果数字中抽取，不新增事实。 */
  projects: [
    {
      no: 'P—01', id: 'market', name: 'AI市场空间', en: 'AI MARKET SPACE',
      period: '2024.01 — 至今', role: '产品负责人',
      summary: '入职负责的首个 AI 落地项目，从数据调研、比价采购到数据治理体系与应用体系搭建全程操盘。',
      duty: '入职负责的首个AI落地项目，从数据调研/比价采购到数据治理体系搭建，到应用体系的搭建全程操盘且参与研发，目前已搭建市场空间知识库；完成标讯转商机近千万合同额两大目标。',
      features: '围绕网络安全领域从行业、地区、客户、中标方、大项目等维度输出分析报告及结合内部客户、合同等给出排兵布阵经营报告；打通商机系统，实时标讯同步对应销售进行抢标落单。',
      results: '2025至今已有有标讯落地合同额超千万；市场空间应用覆盖用户100%，高频是月度、季度、半年度，年底等时间点。',
      metrics: [
        { value: '超千万', label: '标讯落地合同额' },
        { value: '近千万', label: '标讯转商机目标' },
        { value: '100%', label: '应用覆盖用户' },
        { value: '2024.01', label: '首个 AI 落地项目' }
      ],
      screenshots: [
        { src: 'assets/projects/doc-04.webp', title: '市场空间数据总览', desc: '文档、阅读、编辑与下载数据一屏掌握' },
        { src: 'assets/projects/doc-05.webp', title: '区域市场空间分析', desc: '按区域与主题查看分析报告' },
        { src: 'assets/projects/doc-06.webp', title: '每日标讯订阅', desc: '按行业与地域订阅每日商机' },
        { src: 'assets/projects/doc-07.webp', title: 'LTC 机会点打通', desc: '订阅标讯进入机会点跟进与落单' },
        { src: 'assets/projects/doc-08.webp', title: '市场情报分析平台', desc: '市场变化、项目分布与中标分析' }
      ]
    },
    {
      no: 'P—02', id: 'tender', name: 'AI招投标', en: 'AI TENDER ASSIST',
      period: '2025.04 — 至今', role: '产品负责人',
      summary: '把招标文件解析到标前检查的招投标全周期搬上线。',
      duty: '作为产品负责人，产品调研、产品设计到参与研发，后运营推广及迭代。',
      features: '从招标文件解析—>满足度评估—>投标文件生成（商务、技术）—> 标前检查全周期线上化。',
      results: '2025年完成近500个项目的招投标，2026年近1000个项目的招投标。',
      metrics: [
        { value: '近 500', label: '2025 年项目数' },
        { value: '近 1000', label: '2026 年项目数' },
        { value: '4 步', label: '全周期线上化' },
        { value: '2025.04', label: '项目启动' }
      ],
      screenshots: [
        { src: 'assets/projects/doc-09.webp', title: '招投标工作台', desc: '项目任务与待办集中处理' },
        { src: 'assets/projects/doc-10.webp', title: 'AI 辅助招投标', desc: '资质、标书与进度协同管理' }
      ]
    },
    {
      no: 'P—03', id: 'xiaomi', name: '营销AI小秘', en: 'MARKETING AI COMPANION',
      period: '2025.09 — 至今', role: '产品负责人 · Hermes Agent',
      summary: '7 个 AI + 营销应用场景、25 个 AI 技能的一线应用入口。',
      duty: '作为产品负责人，同时也是Skill贡献者；跨部门拉通；带5人项目成员。负责每个技能的评审（过程：业务方案 → Skill → 测评 → 验收 → 迭代）。',
      features: '7个AI+营销应用场景（增量机会->客户运营->商机跟进 ->招投标->合同过程->业绩经营->日常工作）总计25个AI技能。',
      results: '2026年交互量（PV）7W+，服务用户( UV)是1100，用户覆盖率100%，25项技能中16个技能调用量（PV）超1000，最高调用1.5W+。',
      metrics: [
        { value: '7W+', label: '2026 交互量 PV' },
        { value: '1100', label: '服务用户 UV' },
        { value: '25 / 16', label: '技能 / PV 超千' },
        { value: '1.5W+', label: '最高单技能 PV' }
      ]
    },
    {
      no: 'P—04', id: 'anxiaoqu', name: '安小渠', en: 'CHANNEL DIGITAL EMPLOYEE',
      period: '2026.07 — 2026.09', role: '独立研发 · LLM+RAG+workflow',
      summary: '面向渠道伙伴的数字员工，两个月完成从立项到上线。',
      duty: '独立负责需求收集、方案设计、AI 技术选型、研发、发布与运营全周期，两个月完成从立项到上线。',
      features: '渠道政策问答、产品问答、文档下载、机会点查询、渠道产品选型、查标讯等功能，提升渠道的工作效率，减轻行销对渠道的部分支撑工作。',
      results: '总PV 10607，总UV 532，渠道重复答疑量明显下降50%。',
      metrics: [
        { value: '10607', label: '总 PV' },
        { value: '532', label: '总 UV' },
        { value: '-50%', label: '渠道重复答疑量' },
        { value: '2 个月', label: '立项到上线' }
      ]
    },
    {
      no: 'P—05', id: 'xingxiao', name: '行销数字员工', en: 'PRE-SALES DIGITAL EMPLOYEE',
      period: '2026.01 — 2026.12', role: '产品负责人 · 多技术架构',
      summary: '售前五大场景、20+ 技能应用，为整体项目结果负责。',
      duty: '主负责整体项目推进，资源拉通等，为结果负责。部分场景技能承担产品职责。',
      features: '售前知识问答和下载，售前交流，编写方案，招投标AI辅助，日常工作五大场景20+技能应用。',
      results: 'PV 5.8W，UV 1100+，售前使用覆盖率97%。',
      metrics: [
        { value: '5.8W', label: 'PV' },
        { value: '1100+', label: 'UV' },
        { value: '97%', label: '售前使用覆盖率' },
        { value: '20+', label: '技能应用' }
      ],
      screenshots: [
        { src: 'assets/projects/doc-12.webp', title: '行销数字员工', desc: '售前知识问答与常用问题引导' },
        { src: 'assets/projects/doc-13.webp', title: 'Skill 工作流', desc: '人设、业务流程与工具配置' }
      ]
    }
  ],

  /* 营销 AI 小秘 · 16 项王牌技能（随该项目详情一起展示，不再单独成章）
     按调用热度分四档，Tab 切换查看；logo 来自数字员工头标，按语义匹配且不重复。 */
  skillHead: {
    title: '营销 AI 小秘 · 16 项王牌技能',
    sub: '来自这个项目 25 个 AI 技能中，调用量 PV 超 1000 的 16 项；按调用热度筛选查看。'
  },
  skillTabs: ['全部', '爆款', '火热', '热', '日常'],
  skillLegend: [
    { key: '爆款', note: '5000+ 次' },
    { key: '火热', note: '约 3000 次' },
    { key: '热', note: '约 2000 次' },
    { key: '日常', note: '约 1000 次' }
  ],
  skills: [
    { no: '01', heat: '爆款', glyph: '案', logo: 'assets/skill-logos/opportunity.webp', name: '找项目案例', desc: '按行业 / 区域 / 金额 / 产品 / 客户等找案例，合同回款可查' },
    { no: '02', heat: '爆款', glyph: '答', logo: 'assets/skill-logos/product-qa.webp', name: '产品能力问答', desc: '各产线、安服、恒脑等产品能力问答' },
    { no: '03', heat: '爆款', glyph: '载', logo: 'assets/skill-logos/download.webp', name: '资料下载', desc: '按产品名 / 资料名称输入需求，资料快速下载' },
    { no: '04', heat: '爆款', glyph: '资', logo: 'assets/skill-logos/qualification.webp', name: '查资质', desc: '按产品名 / 资质名 / 漏洞名查资质，按需下载' },
    { no: '05', heat: '火热', glyph: '人', logo: 'assets/skill-logos/bid-review.webp', name: '查招投标人员', desc: '按招标人员条件输出符合人选，可下载履历' },
    { no: '06', heat: '火热', glyph: '客', logo: 'assets/skill-logos/vip-client.webp', name: '查内部客户', desc: '内部客户等级、类型、负责人等信息快查' },
    { no: '07', heat: '火热', glyph: '排', logo: 'assets/skill-logos/project.webp', name: '查排产/发货', desc: '按合同号查排产与发货详细信息' },
    { no: '08', heat: '火热', glyph: '维', logo: 'assets/skill-logos/customer-success.webp', name: '查维保', desc: '按合同号 / 序列号查询维保详细信息' },
    { no: '09', heat: '热', glyph: '选', logo: 'assets/skill-logos/product-select.webp', name: '产品选型', desc: '按招标要求快速给出产品选型建议清单' },
    { no: '10', heat: '热', glyph: '核', logo: 'assets/skill-logos/param-check.webp', name: '参数核对', desc: '按招标要求快速完成参数核对并出清单' },
    { no: '11', heat: '热', glyph: '绩', logo: 'assets/skill-logos/forecast.webp', name: '业绩查询/预测', desc: '一句话查业绩缺口、待确认合同、业绩预测' },
    { no: '12', heat: '热', glyph: '案', logo: 'assets/skill-logos/solution.webp', name: '写方案', desc: '输入背景与需求，输出解决方案可直接下载' },
    { no: '13', heat: '日常', glyph: '报', logo: 'assets/skill-logos/daily-report.webp', name: '销售日报', desc: '文字 / 语音快速录入拜访与商机跟进记录' },
    { no: '14', heat: '日常', glyph: '企', logo: 'assets/skill-logos/company-profile.webp', name: '查企业信息', desc: '客户风险、关联关系、法人等公开信息快查' },
    { no: '15', heat: '日常', glyph: '联', logo: 'assets/skill-logos/contact.webp', name: '找对接人', desc: '快查产线、行业、渠道、营销等领域对接人' },
    { no: '16', heat: '日常', glyph: '像', logo: 'assets/skill-logos/insight.webp', name: '客户画像分析', desc: '1 分钟生成全方位的客户画像信息' }
  ],

  /* 效能与全周期覆盖（放在 AI 超级个体模块右侧下方） */
  impact: [
    { no: 'I—01', label: '研发效能', ratio: '-83%', from: '12 人周', to: '2 人周', text: '行销数字员工：1 人 + AI 替代五岗位接力', tone: 'blue', icon: 'code' },
    { no: 'I—02', label: '业务效能', ratio: '120×', from: '2–3 小时', to: '1 分钟', text: 'AI 招投标：跨平台检索到 1 分钟命中', tone: 'violet', icon: 'bolt' },
    { no: 'I—03', label: '分析效能', ratio: '-70%', from: '10 天 1 版', to: '3 天 32 份', text: 'AI 市场空间：把分析方法做成框架', tone: 'amber', icon: 'chart' },
    { no: 'I—04', label: '全周期覆盖', ratio: '1 人', from: '多岗位接力', to: '全周期落地', text: '一个人 + AI，覆盖全周期', tone: 'green', icon: 'layers' }
  ],

  /* 教育背景 与 工作经历 —— 按文档要求分成两个独立章节 */
  education: [
    { year: '2017.09', end: '2020.06', org: '西安邮电大学', role: '计算机应用技术｜硕士（学硕）',
      desc: '研究方向：社交数据挖掘与自然语言处理；陕西省网络数据分析与智能处理重点实验室；两篇论文发表于北大核心期刊（知网可查）。',
      tags: ['NLP', '社交数据挖掘', '北大核心 ×2'] },
    { year: '2013.09', end: '2017.07', org: '延安大学', role: '计算机科学与技术｜本科',
      desc: '专业绩点年级前 5%，获国家奖学金。', tags: ['年级前 5%', '国家奖学金'] }
  ],
  career: [
    { year: '2023.05', end: '至今', org: '安恒信息 · 营销中心', role: 'AI 应用产品经理（负责人）',
      desc: '主导营销数字化平台基础建设及 AI 场景应用建设，已打造公司级三大数字员工 IP；此前完成售前领域「市场空间 → 项目管理 → 招投标 → 知识中心 → 培训赋能 → 经营分析」全场景数智化闭环。',
      tags: ['数字员工 IP', 'Skill 技能包', '赋能运营'] },
    { year: '2021.12', end: '2023.05', org: '海康威视 · 技术中心', role: '产品经理',
      desc: '负责 ITR 数字化建设，0→1 落地智能派单与备件可视化追踪：故障响应时长 -30%、工单处理效率 +40%、一次解决率 92%；首次引入帆软 BI 建成领域指标看板，获集团年度数字化创新标杆案例。',
      tags: ['ITR', '帆软 BI', '指标体系'] },
    { year: '2019.01', end: '2021.12', org: '数字浙江 · 研发中心', role: '产品经理',
      desc: '参与浙江省级政务数字化建设，独立管理信息化项目全周期，累计交付 3 个项目；负责 IRS 信息化项目管理平台，全省 100% 线上申报、审批效率 +40%、档案合规率 98%，获省级政务数字化标杆案例并标准化向全国推广。',
      tags: ['政务数字化', '项目管理平台'] }
  ],

  /* 工具与方法：内容保持，展示重新设计（能力域卡 + 工具矩阵） */
  stack: [
    { group: '大模型与智能体', items: ['LLM 原理', 'RAG 检索增强', 'MCP 协议', '提示工程', 'Agent 智能体', '复杂工作流编排', '模型选型评估', '私有化模型对接'] },
    { group: 'AI 研发平台', items: ['WorkBuddy', 'Hermes', 'DSH', '阿里 DEAP', '千问办公', 'Foundry', 'Kimi', 'ChatGPT', 'Cursor', 'WeKnora', 'Obsidian'] },
    { group: '数据与分析', items: ['帆软 BI', '业务指标体系', '可视化看板建模', '用户行为分析', 'A/B 实验', '灰度发布', '效果归因'] },
    { group: '工程方法', items: ['JSON Schema', '条件表达式树', 'Skill 技能包', '测试用例集', '准入规则配置', '埋点与复盘'] }
  ],

  coreAbilities: [
    { title: 'AI 产品全链路落地', desc: '业务痛点诊断、AI 场景挖掘盘点与价值优先级评估、智能体及 Skill 能力设计研发、效果指标测评、上线后运营闭环迭代。' },
    { title: '大模型技术功底', desc: 'LLM 原理、RAG 检索增强、MCP 协议应用、提示工程、大模型选型评估、私有化模型对接部署、复杂 AI 工作流编排与流程设计。' },
    { title: '数据与量化能力', desc: '帆软 BI、业务指标体系搭建、可视化看板建模、用户行为分析、A/B 实验、灰度发布与效果归因。' },
    { title: '团队管理 & 规模化落地', desc: '直管 3 人产品小组，跨职能协同 10 人研发团队，完成规模化推广、赋能与落地。' }
  ],

  /* 顶部导航 Tab · 章节口径对齐文档（滚动联动高亮、点击定位、常驻） */
  nav: [
    { label: '首页', href: '#hero' },
    { label: 'AI 超级个体', href: '#positioning' },
    { label: 'AI能力/全链路', href: '#capabilities' },
    { label: '重点 AI 项目', href: '#projects' },
    { label: '教育背景', href: '#education' },
    { label: '工作经历', href: '#career' },
    { label: '荣誉展示', href: '#honors' },
    { label: '工具与方法', href: '#stack' },
    { label: '持续精进', href: '#now' },
    { label: '联系', href: '#contact' }
  ],

  /* 能力卡片网格 · 右上角标签 = 单独的能力分类（不带组织名） */
  capabilityTabs: ['全部', '全周期', '技术', '数据', '组织'],
  capabilityCards: [
    { cat: '全周期', no: 'A—01', team: 'AI 全链路', name: 'AI 产品全链路落地', desc: '业务痛点诊断 → 场景挖掘与价值排序 → 智能体与 Skill 设计研发 → 效果测评 → 上线运营迭代。', score: '7 场景', tint: 'blue', tag: '核心' },
    { cat: '技术', no: 'A—02', team: '模型与技术', name: '大模型技术功底', desc: 'LLM 原理、RAG 检索增强、MCP 协议、提示工程、模型选型评估与复杂 AI 工作流编排。', score: '8 项', tint: 'violet', tag: '热门' },
    { cat: '全周期', no: 'A—03', team: '业务结构化', name: '业务 Know-how 结构化', desc: '把招投标等专业口径写成 JSON Schema 与条件表达式树，让规则可执行、结论可回溯。', score: '25 个技能', tint: 'cyan', tag: '' },
    { cat: '数据', no: 'A—04', team: '数据量化', name: '数据与量化能力', desc: '帆软 BI、业务指标体系、可视化看板建模、用户行为分析、A/B 实验与效果归因。', score: '7 项', tint: 'indigo', tag: '' },
    { cat: '技术', no: 'A—05', team: '研发平台', name: 'AI 研发平台组合', desc: 'WorkBuddy / Hermes / DEAP / Foundry 等 7 个平台按任务选工具，交叉验证结果。', score: '11 项', tint: 'blue', tag: '' },
    { cat: '组织', no: 'A—06', team: '组织规模化', name: '团队管理 & 规模化', desc: '直管 3 人产品小组、跨职能协同 10 人研发团队，完成规模化推广、赋能与落地。', score: '20 场', tint: 'violet', tag: '' },
    { cat: '全周期', no: 'A—07', team: '现场交付', name: 'FDE 式现场交付', desc: '从需求澄清、方案设计到现场交付与复盘，一个人把链路跑通，不等 IT 排期。', score: '0 后端', tint: 'cyan', tag: 'NEW' },
    { cat: '组织', no: 'A—08', team: '资产复用', name: '成果资产化与复用', desc: '把个人能力打包成标准 Skill 技能包与答疑资产，被同事复制到渠道伙伴「安小渠」。', score: '2 个 IP', tint: 'indigo', tag: '' }
  ],

  /* 持续精进：按文档只保留两点 */
  now: {
    eyebrow: 'NOW / 持续精进',
    title: '接下来要做的两件事',
    items: [
      { label: '一', title: '建设围绕业务全周期的综合办公平台', text: '统一能力入口、统一技术架构与统一基模，把入口收拢、把数据留在边界内，并补上上下文记忆与历史记录。' },
      { label: '二', title: '成为成熟的 FDE 工程师', text: '能在客户现场独当一面，从需求澄清、方案设计到交付复盘一个人扛下来。' }
    ]
  },

  /* 联系 · 按 2026-12-29 截图红字批注原文落位：
     岗位行 = 匹配岗位口径；底部一行 = 电话 · 杭州 · 邮箱，不再写简历提供说明。 */
  contact: {
    eyebrow: 'GET IN TOUCH',
    lead: '匹配岗位：AI产品经理/AI应用落地/FDE相关岗位',
    note: '邮箱（peilong.liu@foxmail.com）'
  }
};
