export const SITE_CONFIG = {
  siteVersion: 'v3.0',
  modelVersion: 'Si-Model v3.0',
  gctsVersion: 'v0.1-beta',
  lastCalibrated: '2026-12',
  lastCalibratedZh: '2026年12月',
  hero: {
    zh: {
      eyebrow: '硅基大宗主理人 · 关键矿产跨境供应链与矿冶运营负责人',
      name: '王国东',
      nameEn: 'Gordon Wang',
      slogan: '贸易的终局，算法的起点',
      subtitle:
        '深耕大宗商品矿产二十余载，构建涵盖国际贸易货物流转、金融结算风控与实体矿冶综合运营的复合壁垒。坚持第一性原理与数据建模，赋能关键矿产物理供应链的系统性升级。',
      ctaResume: '查阅完整履历 / 导出 PDF',
      ctaContact: '商务与供应链合作',
      ctaReports: '深度研报',
      ctaGcts: 'GCTS 决策系统',
      pillars: [
        {
          index: '01',
          title: '国际贸易货物流转',
          desc: '西非 / 东南亚关键矿产直采、跨境多式联运与港口清关',
        },
        {
          index: '02',
          title: '金融结算与风控',
          desc: 'T/T 节点控货、全流程代理清关、L/C 与仓单供应链金融',
        },
        {
          index: '03',
          title: '实体矿冶综合运营',
          desc: '越南 19000KVA×2 矿热炉二期总包管理与仓储成本优化',
        },
      ],
      metrics: [
        {
          value: '20+ 年',
          label: '实体矿冶与跨境贸易',
          desc: '上游矿源尽调 · 冶炼运营 · 港口清关',
        },
        {
          value: '3 亿美元',
          label: '海外直采供应链规模',
          desc: '聚焦西非 / 东南亚关键矿产直采与风控',
        },
        {
          value: '19000KVA×2',
          label: '越南矿热炉二期建设',
          desc: '驻守海外十年，打造东南亚产能第一产线',
        },
        {
          value: '{REPORT_COUNT} 篇',
          label: '产业级原创深度研报',
          desc: '第一性原理拆解宏观周期与实物供需结构',
        },
      ],
    },
    en: {
      eyebrow: 'Principal of Silicon Commodity · Cross-Border Critical Minerals & Smelting Operations',
      name: 'Gordon Wang',
      nameEn: '王国东',
      slogan: 'End of Legacy Trade, Origin of Algorithms',
      subtitle:
        'Over 20 years in bulk mineral commodities, uniting international physical trade flows, financial settlement risk control, and smelting operations. Applying first-principles thinking and data modeling to systematically upgrade critical minerals supply chains.',
      ctaResume: 'Full Dossier / Export PDF',
      ctaContact: 'Business Inquiries',
      ctaReports: 'Research Archive',
      ctaGcts: 'GCTS System',
      pillars: [
        {
          index: '01',
          title: 'Physical Trade & Logistics',
          desc: 'Direct sourcing in West Africa & SE Asia, multimodal corridors & port clearance',
        },
        {
          index: '02',
          title: 'Settlement & Risk Control',
          desc: 'T/T milestone control, agency import clearance, L/C & warehouse receipt finance',
        },
        {
          index: '03',
          title: 'Smelting & Plant Operations',
          desc: '19000KVA×2 submerged arc furnace EPC management in Vietnam & logistics cost optimization',
        },
      ],
      metrics: [
        {
          value: '20+ Yrs',
          label: 'Mining & Cross-Border Trade',
          desc: 'Mine due diligence, smelting ops & port clearance',
        },
        {
          value: '$300M',
          label: 'Direct Sourcing Volume',
          desc: 'West Africa & SE Asia critical minerals sourcing',
        },
        {
          value: '19000KVA×2',
          label: 'Vietnam Furnace Phase II',
          desc: '10 years on-site, #1 ferroalloy capacity in SE Asia',
        },
        {
          value: '{REPORT_COUNT}',
          label: 'Industrial Research Reports',
          desc: 'First-principles macro cycles & physical supply-demand',
        },
      ],
    },
  },
  gctsCases: [
    {
      id: 'case-001',
      code: '案例 01 · 乍得锑矿',
      badge: '陆港多式联运',
      target: '乍得高品位锑矿 (52% Sb)',
      corridor: 'Mongo → Ngaoundéré → Douala 港',
      reconciliation: 'EXW / FOB 倒算 · 4 套标准 Excel 物理对账表',
      outcome: '精准拦截 7.15–10.15 雨季阻断滞港风险，单笔测算耗时由 2 天压缩至 15 分钟',
    },
    {
      id: 'case-002',
      code: '案例 02 · 西非锆钛矿',
      badge: '脱敏直采链路',
      target: '西非 / 尼日利亚锆钛精矿（脱敏）',
      corridor: '矿区 EXW / 出口港 FOB → 中国湛江港',
      reconciliation: 'T/T 节点控货 · 水分/品位扣减与汇损对账',
      outcome: '打通海陆清关与预付款资金占用倒算，实时校验单吨到岸安全边际',
    },
  ],
  cooperationScope: [
    {
      index: '01',
      title: '海外矿源直采与尽调',
      desc: '西非 / 东南亚关键矿产产地勘察、资源核验与直采渠道搭建',
    },
    {
      index: '02',
      title: '代理进口与供应链风控模型',
      desc: 'T/T 跨境结算风控、全流程代理清关（含垫资/L/C/仓单）与到岸倒算',
    },
    {
      index: '03',
      title: '定制产业研报与 GCTS 部署',
      desc: '关键金属周期研究、企业私有化报价与 Excel 物理对账系统落地',
    },
  ],
} as const;
