export const SITE_CONFIG = {
  siteVersion: 'v3.0',
  modelVersion: 'Si-Model v3.0',
  gctsVersion: 'v0.1-beta',
  lastCalibrated: '2026-12',
  lastCalibratedZh: '2026年12月',
  hero: {
    zh: {
      badge: '硅基大宗 · 产业研报与风控终端 v3.0',
      status: '研究数据定期校准',
      statusDetail: '数据周期：2026年12月校准',
      titleLine1: '贸易的终局',
      titleLine2: '算法的起点',
      subtitle:
        '深耕大宗商品跨境贸易、T/T 结算风控与实体矿冶运营 20 余载。以第一性原理与数字化建模，重构关键矿产（锆钛 / 锑 / 钨 / 锂）的物理供应链。',
      ctaPrimary: '启动 GCTS 决策系统',
      ctaSecondary: '进入金属周期地图',
      ctaReportsPrefix: '浏览',
      ctaReportsSuffix: '篇深度研报 →',
      metrics: [
        {
          value: '20+ 年',
          label: '实体矿冶与跨境贸易',
          desc: '覆盖上游矿源尽调、冶炼运营与港口清关',
          accent: 'text-white',
        },
        {
          value: '3 亿美元',
          label: '海外直采供应链规模',
          desc: '聚焦西非/全球关键矿产 T/T 直采与风控',
          accent: 'text-cyan-400',
        },
        {
          value: '{REPORT_COUNT}+ 篇',
          label: '原创产业级深度研报',
          desc: '宏观周期、地缘博弈与实物供需第一性原理拆解',
          accent: 'text-emerald-400',
        },
        {
          value: '100%',
          label: '物理单证与 Excel 对账',
          desc: '前端建模与离线金融报表公式严格对齐',
          accent: 'text-purple-400',
        },
      ],
    },
    en: {
      badge: 'SILICON COMMODITY · RESEARCH & RISK TERMINAL v3.0',
      status: 'PERIODIC AUDIT ACTIVE',
      statusDetail: 'Data Calibrated: 2026-12',
      titleLine1: 'End of Legacy Trade',
      titleLine2: 'Origin of Algorithms',
      subtitle:
        '20+ years in cross-border critical minerals trading, T/T settlement risk control, and physical smelting operations. Reconstructing Zr/Ti, Sb, W & Li supply chains through first-principles modeling.',
      ctaPrimary: 'Launch GCTS System',
      ctaSecondary: 'Metals Cycle Map',
      ctaReportsPrefix: 'Browse',
      ctaReportsSuffix: 'Research Reports →',
      metrics: [
        {
          value: '20+ Yrs',
          label: 'Mining & Cross-Border Trade',
          desc: 'Mine due diligence, smelting ops & port clearance',
          accent: 'text-white',
        },
        {
          value: '$300M',
          label: 'Direct Sourcing Volume',
          desc: 'West Africa & global critical minerals T/T sourcing',
          accent: 'text-cyan-400',
        },
        {
          value: '{REPORT_COUNT}+',
          label: 'Industrial Research Reports',
          desc: 'Macro cycles, geopolitics & physical supply-demand',
          accent: 'text-emerald-400',
        },
        {
          value: '100%',
          label: 'Excel Physical Reconciliation',
          desc: 'Web pricing logic strictly matched to offline models',
          accent: 'text-purple-400',
        },
      ],
    },
  },
  gctsCases: [
    {
      id: 'case-001',
      code: 'CASE 001 · 乍得锑矿',
      badge: 'CHAD-SB · 陆港多式联运',
      target: '乍得高品位锑矿 (52% Sb)',
      corridor: 'Mongo → Ngaoundéré → Douala 港',
      reconciliation: 'EXW/FOB 倒算 · 4 套标准 Excel 对账表',
      outcome: '精准拦截 7.15–10.15 雨季阻断风险，单笔测算由 2 天压缩至 15 分钟',
    },
    {
      id: 'case-002',
      code: 'CASE 002 · 西非锆钛矿',
      badge: 'WEST AFRICA → ZHANJIANG · 脱敏模型',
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
