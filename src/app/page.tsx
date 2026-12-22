'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Rss,
  Terminal,
  Clock,
  Compass,
  FileText,
  Boxes,
  Workflow,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { AUTHOR_INFO } from '@/data/biography';
import { ALL_REPORTS } from '@/data/reports';
import { SITE_CONFIG } from '@/data/site-config';
import PriceTicker from '@/components/layout/PriceTicker';

/**
 * 核心金属周期雷达前哨数据 (7 大战略矿种实时快照)
 * 与 cycle-map 保持底层指标一致，首页即刻渲染
 */
const SNAPSHOT_COMMODITIES = [
  {
    name: '精炼铜 (Copper)',
    slug: 'copper',
    symbol: 'HG=F',
    score: 88,
    status: '供不应求 / TC/RC 跌为负值',
    trend: 'up' as const,
    changeText: '+3.8% 矿端极度紧缺',
    cyclePhase: '矿端刚性短缺 / 极度紧平衡 (Stage 1)',
    badgeColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    barColor: 'bg-emerald-400',
    focus: 'TC/RC 倒挂负值 · 算力电网刚需 · 全球缺矿'
  },
  {
    name: '海绵锆 (Zirconium)',
    slug: 'zirconium',
    symbol: 'ZR',
    score: 68,
    status: '相对高位运行 / 近月动能偏弱',
    trend: 'neutral' as const,
    changeText: '-0.8% 高位承压盘整',
    cyclePhase: '高位博弈期 / 承压盘整 (Stage 2)',
    badgeColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    barColor: 'bg-cyan-400',
    focus: '澳洲精矿挺价 · 下游采购放缓 · 核电涂层'
  },
  {
    name: '氧化镨钕/稀土 (Rare Earth)',
    slug: 'rare-earth',
    symbol: 'RE',
    score: 62,
    status: '配额指标收紧 / 政策筑底回升',
    trend: 'up' as const,
    changeText: '+2.4% 配额刚性管控',
    cyclePhase: '配额硬约束 / 筑底复苏 (Stage 2)',
    badgeColor: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    barColor: 'bg-indigo-400',
    focus: '配额指标增速骤降 · 人形机器人永磁 · 战略溯源'
  },
  {
    name: '精炼镍 (Nickel)',
    slug: 'nickel',
    symbol: 'NI',
    score: 42,
    status: '印尼重塑成本 / 低位拉锯整理',
    trend: 'neutral' as const,
    changeText: '+0.4% 成本线拉锯',
    cyclePhase: '成本再锚定 / 宽幅筑底 (Stage 3)',
    badgeColor: 'text-brand-gold border-amber-500/30 bg-amber-500/10',
    barColor: 'bg-amber-400',
    focus: '印尼红土镍矿放量 · 传统高成本矿出清 · 区间拉锯'
  },
  {
    name: '海绵钛 (Titanium)',
    slug: 'titanium',
    symbol: 'TI',
    score: 35,
    status: '持续下跌 / 市场深度探底中',
    trend: 'down' as const,
    changeText: '-14.2% 产能出清探底',
    cyclePhase: '下行探底期 / 产能出清 (Stage 4)',
    badgeColor: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    barColor: 'bg-rose-400',
    focus: '钛白粉产能过剩 · 价格阴跌探底 · 成本线倒挂'
  },
  {
    name: '电解钴 (Cobalt)',
    slug: 'cobalt',
    symbol: 'CO',
    score: 32,
    status: '伴生过剩压制 / 成本线筑底',
    trend: 'down' as const,
    changeText: '-1.8% 伴生矿放量',
    cyclePhase: '深度磨底期 / 产能出清 (Stage 4)',
    badgeColor: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    barColor: 'bg-rose-400',
    focus: '铜钴伴生被动放量 · 三元受LFP挤压 · 成本线磨底'
  },
  {
    name: '碳酸锂 (Lithium)',
    slug: 'lithium',
    symbol: 'LI',
    score: 28,
    status: '近月深跌 / 成本博弈寻底',
    trend: 'down' as const,
    changeText: '-28.5% 成本博弈',
    cyclePhase: '出清阵痛期 / 宽幅磨底 (Stage 4)',
    badgeColor: 'text-rose-500 border-rose-500/30 bg-rose-500/10',
    barColor: 'bg-rose-500',
    focus: '电池级锂盐 · 边际高成本关停 · 供需宽幅磨底'
  }
];

export default function Home() {
  const [commodities, setCommodities] = React.useState(
    SNAPSHOT_COMMODITIES.map((item) => ({ ...item, isLive: false, scoreDelta: 0 }))
  );
  // 首页周期矩阵趋势筛选状态：全部 / 上行紧缺 / 高位博弈 / 磨底出清
  const [matrixFilter, setMatrixFilter] = React.useState<'all' | 'up' | 'neutral' | 'down'>('all');
  // 首屏中英文切换状态（默认中文）
  const [heroLang, setHeroLang] = React.useState<'zh' | 'en'>('zh');
  // GCTS 演示案例切换（Case 001 乍得锑矿 / Case 002 西非锆钛矿）
  const [activeGctsCaseIdx, setActiveGctsCaseIdx] = React.useState<number>(0);

  React.useEffect(() => {
    async function syncCommodityLinkages() {
      try {
        const res = await fetch(`/api/commodities?_t=${Date.now()}`, { 
          cache: 'no-store',
          headers: {
            'Pragma': 'no-cache',
            'Cache-Control': 'no-cache'
          }
        });
        if (res.ok) {
          const liveData = await res.json();
          if (Array.isArray(liveData)) {
            setCommodities((prev) =>
              prev.map((item) => {
                const live = liveData.find((l: { slug: string }) => l.slug === item.slug);
                if (!live) return item;
                return {
                  ...item,
                  score: live.liveScore,
                  status: live.liveStatus,
                  trend: live.trend,
                  changeText: `${live.deltaFormatted} 市场联动`,
                  isLive: live.isLive,
                  scoreDelta: live.scoreDelta,
                };
              })
            );
          }
        }
      } catch {
        // 维持静默降级
      }
    }
    syncCommodityLinkages();
  }, []);

  // 是否已成功联动实时行情
  const hasLiveFeed = commodities.some((c) => c.isLive);

  // Hero 态势监控视窗精选 4 个最具代表性的周期极值标的（兼顾首屏视觉平衡与多空对比）
  const monitorCommodities = React.useMemo(() => {
    const spotlightSlugs = ['copper', 'zirconium', 'rare-earth', 'lithium'];
    return spotlightSlugs
      .map((slug) => commodities.find((c) => c.slug === slug))
      .filter((c): c is (typeof commodities)[0] => Boolean(c));
  }, [commodities]);

  // 首页周期矩阵按趋势筛选结果
  const filteredCommodities = React.useMemo(() => {
    if (matrixFilter === 'all') return commodities;
    return commodities.filter((c) => c.trend === matrixFilter);
  }, [commodities, matrixFilter]);

  const heroCopy = SITE_CONFIG.hero[heroLang];
  const activeGctsCase = SITE_CONFIG.gctsCases[activeGctsCaseIdx];

  // 最新 4 篇产业深度研报：按发布日期倒序自动置顶，同日优先展示核心实操与锆钛/周期代表作
  const featuredReports = React.useMemo(() => {
    const tieBreakOrder = [
      'zircon-titanium-mine-curtailment-supply-gap-import-routes',
      'commodity-import-agent-long-term-contract-prepayment-landed-cost',
      'titanium-dioxide-surplus-capacity-cycle-trade-diversion',
      'zircon-titanium-commodity-cycle-bottom-or-structural-repricing',
    ];

    return [...ALL_REPORTS]
      .filter((r) => r.hasContent)
      .sort((a, b) => {
        const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
        if (dateDiff !== 0) return dateDiff;
        const idxA = tieBreakOrder.indexOf(a.slug);
        const idxB = tieBreakOrder.indexOf(b.slug);
        if (idxA !== -1 || idxB !== -1) {
          return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
        }
        return a.id.localeCompare(b.id);
      })
      .slice(0, 4);
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-[#0a0f1a] text-slate-200 min-h-screen selection:bg-cyan-500/30 selection:text-white">
      {/* 顶部环境光晕 (Ambient Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] bg-cyan-500/[0.04] blur-[140px] rounded-full pointer-events-none"></div>

      {/* 0. 实时大宗商品行情走马灯 */}
      <div className="border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md sticky top-[61px] z-30">
        <PriceTicker />
      </div>

      <main className="relative z-10 space-y-24 md:space-y-36 pb-32">
        {/* 1. HERO 指挥中心控制台 (Hero Command Terminal) */}
        <section id="hero" className="relative pt-12 md:pt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-12 lg:gap-16">
            
            {/* 左侧：核心品牌叙事与行动号召 */}
            <div className="flex flex-col space-y-8">
              {/* 系统状态胶囊 + 中英切换 */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full w-fit">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full shrink-0"></span>
                  <span className="text-[11px] font-bold text-cyan-200 tracking-wider font-mono">
                    {heroCopy.badge}
                  </span>
                  <span className="text-white/20 font-mono text-[10px]">|</span>
                  <span className="text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1">
                    ● {heroCopy.status}
                  </span>
                </div>

                <div
                  className="inline-flex items-center rounded-full border border-white/10 bg-slate-900/70 p-0.5 text-[10px] font-mono"
                  role="group"
                  aria-label="语言切换"
                >
                  <button
                    type="button"
                    onClick={() => setHeroLang('zh')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      heroLang === 'zh'
                        ? 'bg-cyan-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    中
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroLang('en')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      heroLang === 'en'
                        ? 'bg-cyan-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* 核心 Slogan */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.16] tracking-tighter text-white">
                  {heroCopy.titleLine1} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-400 bg-[length:200%_auto] animate-gradient italic">
                    {heroCopy.titleLine2}
                  </span>
                </h1>
                <div className="h-0.5 w-36 bg-gradient-to-r from-cyan-400 via-cyan-400/40 to-transparent"></div>
              </div>

              {/* 主理人立论与价值交付 */}
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light border-l-2 border-cyan-500/40 pl-4">
                {heroCopy.subtitle}
              </p>

              {/* 核心操作按钮矩阵（按业务落地优先级重排） */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/intersection/gcts"
                  className="px-7 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs tracking-widest rounded hover:shadow-[0_0_30px_rgba(56,189,248,0.35)] transition-all flex items-center gap-2 group"
                >
                  <Workflow size={16} /> {heroCopy.ctaPrimary}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/cycle-map"
                  className="px-7 py-3.5 border border-white/15 hover:border-cyan-400/50 text-white font-black text-xs tracking-widest rounded hover:bg-white/5 transition-all flex items-center gap-2"
                >
                  <Compass size={16} className="text-cyan-400" /> {heroCopy.ctaSecondary}
                </Link>

                <Link
                  href="/portfolio"
                  className="px-2 py-2 text-cyan-300 hover:text-cyan-200 font-bold text-xs tracking-wider transition-colors flex items-center gap-1.5 underline underline-offset-4 decoration-cyan-500/40 hover:decoration-cyan-300"
                >
                  <FileText size={14} />
                  {heroCopy.ctaReportsPrefix} {ALL_REPORTS.length} {heroCopy.ctaReportsSuffix}
                </Link>
              </div>

              {/* 关键信誉证据栏（对齐全站口径与真实物理锚点） */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/5">
                {heroCopy.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <div className={`text-2xl font-black font-mono ${metric.accent}`}>
                      {metric.value.replace('{REPORT_COUNT}', String(ALL_REPORTS.length))}
                    </div>
                    <div className="text-xs font-bold text-slate-200">{metric.label}</div>
                    <div className="text-[11px] text-slate-500 leading-snug">{metric.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 右侧：核心态势巡检视窗 (Industrial Telemetry Monitor) */}
            <div className="relative">
              {/* 控制台外壳 */}
              <div className="relative bg-slate-900/60 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
                
                {/* 视窗标题栏 */}
                <div className="flex justify-between items-center border-b border-white/5 pb-4 gap-3">
                  <div className="flex items-center gap-2.5">
                    <Terminal size={15} className="text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-white tracking-wider">
                      核心态势巡检 · 周期风向标
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-[10px] font-mono font-bold shrink-0">
                    {SITE_CONFIG.lastCalibrated} 校准
                  </span>
                </div>

                {/* 口径与校准频率说明 */}
                <p className="text-xs text-slate-400 leading-relaxed border-l-2 border-cyan-400/30 pl-3">
                  基于周度/月度产业供需基本面定期校准，并结合公开市场价格动量辅助验证，量化刻画关键战略矿产所处周期位置。
                </p>

                {/* 精选 4 大周期风向标快照条（保持首屏左右视觉均衡） */}
                <div className="space-y-3 pt-2">
                  <div className="text-[11px] font-mono text-slate-400 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      战略金属周期风向标 (4 / {commodities.length})
                    </span>
                    <span className="text-slate-500">置信指数 · 定期校准</span>
                  </div>

                  {monitorCommodities.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/cycle-map/${c.slug}`}
                      className="group/item flex items-center justify-between p-3 rounded-lg bg-black/25 border border-white/5 hover:border-cyan-400/30 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-black text-white group-hover/item:text-cyan-400 transition-colors">
                          {c.symbol}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-slate-200">{c.name.split(' ')[0]}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{c.cyclePhase}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-black font-mono text-white flex items-center justify-end gap-1">
                            {c.score}<span className="text-[10px] text-slate-500">/100</span>
                            {c.scoreDelta !== 0 && (
                              <span className={`text-[9px] font-bold ${c.scoreDelta > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                ({c.scoreDelta > 0 ? `+${c.scoreDelta}` : c.scoreDelta})
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">{c.changeText}</div>
                        </div>
                        <ArrowUpRight size={14} className="text-slate-600 group-hover/item:text-cyan-400 transition-colors" />
                      </div>
                    </Link>
                  ))}

                  {/* 查看全部 7 大金属快捷锚点 */}
                  <a
                    href="#cycle-matrix"
                    className="block text-center py-2 rounded-lg bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/15 hover:border-cyan-400/30 text-[11px] font-mono font-bold text-cyan-300 transition-all"
                  >
                    展开全部 {commodities.length} 大战略金属矩阵 ↓
                  </a>
                </div>

                {/* 底部真实模型版本与覆盖口径 */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[10px] font-mono text-slate-500">
                  <span className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${hasLiveFeed ? 'bg-emerald-400' : 'bg-cyan-400'}`}></span>
                    MODEL: {SITE_CONFIG.modelVersion} · {hasLiveFeed ? '行情参考已接入' : `${SITE_CONFIG.lastCalibrated} 基准`}
                  </span>
                  <span>{commodities.length} 矿种 · {ALL_REPORTS.length} 研报</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. 核心战略金属周期雷达前哨 (Cycle Radar Matrix) */}
        <section id="cycle-matrix" className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-[11px] tracking-wider font-bold">
                <Compass size={14} /> {SITE_CONFIG.modelVersion} · 全球战略金属周期监测
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                金属周期地图 <span className="text-cyan-400 font-light italic">/ 核心矩阵</span>
              </h2>
              <p className="text-sm text-slate-400 font-light max-w-2xl leading-relaxed">
                基于“硅基定价模型”（{SITE_CONFIG.modelVersion}），按周度/月度产业基本面定期校准，并结合公开市场价格动量，综合刻画宏观流动性、实物显性库存、能源成本与终端需求的相互作用。
              </p>
            </div>

            <Link
              href="/cycle-map"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 tracking-wider uppercase group"
            >
              进入全景周期控制台
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 周期趋势交互筛选条 */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {[
              { key: 'all' as const, label: `全部品种 (${commodities.length})` },
              { key: 'up' as const, label: `上行紧缺 (${commodities.filter(c => c.trend === 'up').length})` },
              { key: 'neutral' as const, label: `高位/区间博弈 (${commodities.filter(c => c.trend === 'neutral').length})` },
              { key: 'down' as const, label: `出清磨底 (${commodities.filter(c => c.trend === 'down').length})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setMatrixFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer border ${
                  matrixFilter === tab.key
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.15)]'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 7 大战略金属 + 第 8 张前哨预告卡，构成完整 4×2 Bento 矩阵 */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCommodities.map((item) => (
              <Link
                key={item.slug}
                href={`/cycle-map/${item.slug}`}
                className="group relative p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:bg-slate-900/70 shadow-lg"
              >
                {/* 边角科技感指示线条 */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/[0.03] group-hover:bg-cyan-500/[0.08] transition-all rounded-bl-full pointer-events-none"></div>

                <div className="space-y-6">
                  {/* 头部：代码与评分 */}
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                          TICKER: {item.symbol}
                        </span>
                        {item.scoreDelta !== 0 && (
                          <span className={`text-[9px] font-mono px-1 rounded ${item.scoreDelta > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                            {item.scoreDelta > 0 ? `+${item.scoreDelta}` : item.scoreDelta}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black font-mono text-white tracking-tight">
                        {item.score}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">
                        景气置信度
                      </div>
                    </div>
                  </div>

                  {/* 状态徽标与进度条 */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2.5 py-1 rounded-full border text-[10px] font-bold font-mono ${item.badgeColor}`}>
                        {item.status}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {item.changeText}
                      </span>
                    </div>

                    {/* 置信度进度条 */}
                    <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.barColor} transition-all duration-1000`}
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* 核心关注点标签 */}
                  <p className="text-xs text-slate-400 leading-relaxed font-light line-clamp-2">
                    {item.focus}
                  </p>
                </div>

                {/* 底部直达链接 */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">{item.cyclePhase}</span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                    查看详情 →
                  </span>
                </div>
              </Link>
            ))}

            {/* 全部视图下补齐第 8 张 Bento 卡片：钨 / 锡战略前哨预告 & 全景控制台直达 */}
            {matrixFilter === 'all' && (
              <Link
                href="/cycle-map"
                className="group relative p-6 rounded-2xl bg-slate-900/20 border border-dashed border-white/10 hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:bg-slate-900/50"
              >
                <div className="space-y-5">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-[10px] font-mono font-bold tracking-wider">
                      建模筹备中
                    </span>
                    <Zap size={18} className="text-amber-400/60 group-hover:text-amber-300 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">
                      钨 / 锡 (Tungsten &amp; Tin)
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      战略小金属周期建模筹备中。点击进入全景控制台，查阅全部 {commodities.length} 大金属深度基本面、供需结构与行情参考图表。
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">周期控制台</span>
                  <span className="text-amber-300 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    进入全景地图 →
                  </span>
                </div>
              </Link>
            )}
          </div>
        </section>

        {/* 3. 旗舰数字化资产：GCTS 决策操作系统展台 (Flagship Asset Showcase) */}
        <section id="gcts-showcase" className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-[#101728] via-slate-900/60 to-[#141226] border border-purple-500/20 relative overflow-hidden shadow-2xl backdrop-blur-xl">
            {/* 背景科技光效 */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 blur-[100px] pointer-events-none"></div>

            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center relative z-10">
              <div className="space-y-8">
                {/* 旗舰资产标签 */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-bold tracking-wider rounded-lg font-mono">
                    旗舰业务工具
                  </span>
                  <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-wider rounded-lg font-mono">
                    GCTS {SITE_CONFIG.gctsVersion}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">100% 物理 Excel 对账</span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl sm:text-5xl font-black text-white italic tracking-tight leading-tight">
                    GCTS 关键矿产智能报价 <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-cyan-400">
                      与多式联运决策系统
                    </span>
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
                    大宗商品贸易的盈利核心是对物理物流、海关关税与汇率波动的极限把控。GCTS 打通了 EXW / FOB 联动报价、100% 对账物理 Excel 下载、多式联运走廊运费自动拟合与雨季红线风控拦截。
                  </p>
                </div>

                {/* 三大算法内核标签 */}
                <div className="grid sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="text-xs font-mono font-bold text-purple-300">#01 多式联运倒算</div>
                    <p className="text-[11px] text-slate-400">乍得北部 Mongo 至喀麦隆 750km 复杂走廊分段拆解与倒算。</p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="text-xs font-mono font-bold text-amber-300">#02 100% 物理对账</div>
                    <p className="text-[11px] text-slate-400">前端计算与后端脱机 Excel 报表公式百分百严格对齐。</p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="text-xs font-mono font-bold text-emerald-300">#03 红线风控预警</div>
                    <p className="text-[11px] text-slate-400">7.15-10.15 雨季阻断与地缘异动 Go / No-Go 实时拦截。</p>
                  </div>
                </div>

                {/* 启动与进入入口 */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Link
                    href="/intersection/gcts"
                    className="px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white font-black text-xs tracking-widest rounded-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all flex items-center gap-2 group"
                  >
                    启动 GCTS 体验舱
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href="/gcts/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 border border-white/10 hover:border-purple-400/40 text-slate-300 hover:text-white font-black text-xs tracking-widest rounded-xl hover:bg-white/5 transition-all flex items-center gap-2"
                  >
                    全屏独立控制台 <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* 右侧：双标杆实操案例卡片（支持 Case 001 乍得锑矿 / Case 002 西非锆钛矿切换） */}
              <div className="relative rounded-2xl border border-white/10 bg-slate-950/80 p-6 shadow-2xl backdrop-blur-md space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="ml-1.5 text-[10px] font-mono text-slate-400">
                      GCTS {SITE_CONFIG.gctsVersion} · 脱敏标杆复盘
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-purple-300 font-bold">
                    {activeGctsCase.badge}
                  </span>
                </div>

                {/* 案例切换标签 */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/5 border border-white/5">
                  {SITE_CONFIG.gctsCases.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveGctsCaseIdx(idx)}
                      className={`py-2 px-3 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                        activeGctsCaseIdx === idx
                          ? 'bg-purple-500/25 text-purple-200 border border-purple-400/40'
                          : 'text-slate-400 hover:text-white border border-transparent'
                      }`}
                    >
                      {item.code}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between items-center gap-3 p-3 rounded bg-white/5 border border-white/5">
                    <span className="text-slate-400 shrink-0">评估标的</span>
                    <span className="text-white font-bold text-right">{activeGctsCase.target}</span>
                  </div>
                  <div className="flex justify-between items-center gap-3 p-3 rounded bg-white/5 border border-white/5">
                    <span className="text-slate-400 shrink-0">运输走廊</span>
                    <span className="text-cyan-400 font-bold text-right">{activeGctsCase.corridor}</span>
                  </div>
                  <div className="flex justify-between items-center gap-3 p-3 rounded bg-white/5 border border-white/5">
                    <span className="text-slate-400 shrink-0">对账口径</span>
                    <span className="text-emerald-400 font-bold text-right">{activeGctsCase.reconciliation}</span>
                  </div>
                  <div className="p-3 rounded bg-purple-500/10 border border-purple-500/25 space-y-1">
                    <div className="text-[10px] text-purple-300 font-bold">实操风控与降本复盘</div>
                    <p className="text-[11px] text-slate-200 leading-relaxed font-sans">
                      {activeGctsCase.outcome}
                    </p>
                  </div>
                </div>

                <div className="pt-1 text-center">
                  <Link
                    href="/intersection/gcts"
                    className="text-xs text-purple-300 hover:text-purple-200 font-bold tracking-wider underline underline-offset-4"
                  >
                    进入 GCTS 交互体验舱 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 最新重磅智库研报 (Latest Intelligence Dispatches) */}
        <section id="latest-reports" className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-[11px] tracking-wider font-bold">
                <FileText size={14} /> 产业深度研报档案 · 按发布日期自动更新
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                最新深度智库研报
              </h2>
              <p className="text-sm text-slate-400 font-light max-w-2xl leading-relaxed">
                全站已收录 {ALL_REPORTS.length} 篇产业级研报。坚持以第一性原理拆解宏观周期、地缘政治与实物供需裂口。
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 tracking-wider uppercase group"
            >
              浏览全部 {ALL_REPORTS.length} 篇研报
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 研报卡片网格 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredReports.map((report) => (
              <article
                key={report.id}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-cyan-400/30 transition-all duration-300 hover:bg-slate-900/80"
              >
                <div className="space-y-4">
                  {/* 研报封面预览 */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/5 bg-slate-950">
                    <Link href={`/portfolio/${report.slug}`} className="block w-full h-full">
                      <img
                        src={report.image}
                        alt={report.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    </Link>
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm border border-cyan-400/30 text-cyan-300 text-[9px] font-mono font-black uppercase tracking-wider">
                        {report.tag}
                      </span>
                    </div>
                  </div>

                  {/* 元数据 */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock size={11} /> {report.readTime}
                    </span>
                    <span>{report.date}</span>
                  </div>

                  {/* 标题 */}
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug line-clamp-2">
                    <Link href={`/portfolio/${report.slug}`}>{report.title}</Link>
                  </h3>

                  {/* 摘要 */}
                  <p className="text-xs text-slate-400 font-light leading-relaxed line-clamp-3">
                    {report.description}
                  </p>
                </div>

                {/* 底部链接 */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-600">#{report.id}</span>
                  <Link
                    href={`/portfolio/${report.slug}`}
                    className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    阅读全文 →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* 特别推荐：十大矿业巨头战略博弈交互页 */}
          <div className="mt-8 p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-cyan-500/20 transition-all flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                <Boxes size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">特别可视化大屏：2026 全球十大矿业巨头战略大博弈</h4>
                <p className="text-xs text-slate-400 font-light mt-0.5">必和必拓、紫金矿业、嘉能可三大阵营雷达图与宏观 Capex 资本开支全景对峙。</p>
              </div>
            </div>
            <Link
              href="/portfolio/mining-2026"
              className="px-5 py-2.5 bg-white/5 hover:bg-cyan-500 hover:text-slate-950 border border-white/10 text-xs font-mono font-bold tracking-wider rounded-lg transition-all shrink-0"
            >
              启动博弈大屏 →
            </Link>
          </div>
        </section>

        {/* 5. 主理人实业背书与数字身份矩阵 (Author Identity & Connect Matrix) */}
        <section id="connect" className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="space-y-4 max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
              <span className="text-[10px] font-black text-cyan-300 tracking-wider font-mono">
                实业履历与合作对接
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter leading-tight">
              硅基逻辑下的 <br />
              <span className="text-cyan-400 italic">实业共鸣与合作</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed">
              本站为主理人研究与实操体系的数字化载体。若需深度矿产供应链合作、可行性论证、研报授权或金融风控探讨，请通过以下矩阵联系。
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* 左侧：主理人实业履历卡片 */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/50 border border-white/10 relative overflow-hidden shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-6 mb-8 relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-600 to-cyan-400 p-0.5 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                  <div className="w-full h-full bg-[#0a0f1a] rounded-[14px] flex items-center justify-center text-cyan-400">
                    <ShieldCheck size={36} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white leading-none mb-2">{AUTHOR_INFO.name}</h3>
                  <p className="text-cyan-400/80 font-mono text-xs tracking-wider">{AUTHOR_INFO.job_title}</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-1">{AUTHOR_INFO.location}</p>
                </div>
              </div>

              {/* 核心专注领域 */}
              <div className="space-y-3 mb-8">
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  核心业务战壕 / Operational Focus
                </div>
                <div className="grid gap-2">
                  {AUTHOR_INFO.focus.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between gap-3 text-xs font-mono"
                    >
                      <span className="text-slate-300 leading-snug">{item}</span>
                      <span className="text-cyan-400 shrink-0">● 核心实操</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 核心战绩数据 */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {AUTHOR_INFO.highlights.map((h, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-black/30 border border-white/5">
                    <div className="text-lg font-black text-cyan-400 font-mono">{h.value}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{h.label}</div>
                  </div>
                ))}
              </div>

              {/* 查看完整履历按钮 */}
              <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                <div className="text-[11px] text-slate-500 font-mono">
                  支持一键导出标准 PDF 简历
                </div>
                <Link
                  href="/about"
                  className="px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 border border-cyan-500/30 text-xs font-mono font-bold tracking-wider rounded-lg transition-all flex items-center gap-1.5"
                >
                  查看完整实业履历 →
                </Link>
              </div>
            </div>

            {/* 右侧：合作边界清单 + 社交与合作矩阵 */}
            <div className="space-y-6">
              {/* 合作边界清单（明确找我合作能得到什么） */}
              <div className="p-6 rounded-3xl bg-slate-900/60 border border-cyan-500/20 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white tracking-wider">合作边界与交付清单</span>
                  <span className="text-[10px] font-mono text-cyan-400">可直连洽谈</span>
                </div>
                <div className="grid gap-2.5">
                  {SITE_CONFIG.cooperationScope.map((scope) => (
                    <div
                      key={scope.index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-black/30 border border-white/5"
                    >
                      <span className="text-[11px] font-mono font-black text-cyan-400 shrink-0 mt-0.5">
                        {scope.index}
                      </span>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-white">{scope.title}</div>
                        <div className="text-[11px] text-slate-400 leading-snug">{scope.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* 微信公众号 */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 transition-all group relative overflow-hidden shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2.5 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                        <Rss size={20} />
                      </div>
                      <div>
                        <span className="text-xs font-black text-white block tracking-tight">
                          {AUTHOR_INFO.social.officialAccount.label}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          研报与实操深度更新
                        </span>
                      </div>
                    </div>

                    <div className="aspect-square bg-white rounded-2xl overflow-hidden p-3 group-hover:scale-[1.02] transition-all duration-300 shadow-md">
                      <Image
                        src={AUTHOR_INFO.social.officialAccount.qrCode}
                        alt="硅基大宗公众号二维码"
                        width={280}
                        height={280}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  <p className="mt-6 text-center text-[10px] text-slate-400 font-mono bg-white/5 py-2 rounded-xl border border-white/5 tracking-wider">
                    微信扫码关注 @{AUTHOR_INFO.social.officialAccount.name}
                  </p>
                </div>

                {/* 商务与专业社交链接 */}
                <div className="flex flex-col gap-4">
                  {/* 电子邮箱 */}
                  <a
                    href={`mailto:${AUTHOR_INFO.email}`}
                    className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 transition-all hover:bg-slate-800/80 flex items-center justify-between group"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-white tracking-wider block">
                        商务合作邮箱
                      </span>
                      <span className="text-xs text-cyan-400 font-mono">{AUTHOR_INFO.email}</span>
                    </div>
                    <ArrowRight size={14} className="text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={AUTHOR_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-blue-500/30 transition-all hover:bg-slate-800/80 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-white tracking-wide">LinkedIn</span>
                        <span className="text-[10px] text-slate-400 font-mono">海外产业履历与对接</span>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </a>

                  {/* Twitter / X */}
                  <a
                    href={AUTHOR_INFO.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-white/30 transition-all hover:bg-slate-800/80 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-white tracking-wide">Twitter / X</span>
                        <span className="text-[10px] text-slate-400 font-mono">海外矿产与周期观察</span>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </a>

                  {/* 数据校准与版本稽核摘要卡片 */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400/90 tracking-wider">
                      <span>模型与数据校准记录</span>
                      <span className="text-emerald-400">● {SITE_CONFIG.lastCalibrated}</span>
                    </div>
                    <div className="space-y-1.5 text-[10px] font-mono text-slate-400">
                      {AUTHOR_INFO.systemLogs.slice(0, 3).map((log) => (
                        <div key={log.id} className="flex justify-between gap-2">
                          <span className="truncate">&gt; {log.text}</span>
                          <span className="text-cyan-400 shrink-0 font-bold">{log.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
