'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileText,
  Mail,
  MapPin,
  Rss,
  Workflow,
  GraduationCap,
  Boxes,
} from 'lucide-react';
import { AUTHOR_INFO } from '@/data/biography';
import { ALL_REPORTS } from '@/data/reports';
import { SITE_CONFIG } from '@/data/site-config';

/**
 * 能力佐证区 · 4 大关键战略矿种基准快照（与 /cycle-map 底层模型口径一致）
 */
const SPOTLIGHT_COMMODITIES = [
  {
    name: '精炼铜',
    symbol: 'HG=F',
    slug: 'copper',
    score: 88,
    phase: '矿端刚性短缺',
    tone: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    name: '海绵锆',
    symbol: 'ZR',
    slug: 'zirconium',
    score: 68,
    phase: '高位博弈盘整',
    tone: 'text-[#1B365D] bg-[#1B365D]/5 border-[#1B365D]/20',
  },
  {
    name: '氧化镨钕',
    symbol: 'RE',
    slug: 'rare-earth',
    score: 62,
    phase: '配额约束筑底',
    tone: 'text-[#9A6B3E] bg-[#F5EFE6] border-[#9A6B3E]/25',
  },
  {
    name: '碳酸锂',
    symbol: 'LI',
    slug: 'lithium',
    score: 28,
    phase: '出清宽幅磨底',
    tone: 'text-rose-700 bg-rose-50 border-rose-200',
  },
];

export default function Home() {
  const [heroLang, setHeroLang] = React.useState<'zh' | 'en'>('zh');
  const [activeCaseIdx, setActiveCaseIdx] = React.useState<number>(0);
  const [commodities, setCommodities] = React.useState(SPOTLIGHT_COMMODITIES);

  React.useEffect(() => {
    async function syncCycleScores() {
      try {
        const res = await fetch(`/api/commodities?_t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const liveData = await res.json();
        if (!Array.isArray(liveData)) return;
        setCommodities((prev) =>
          prev.map((item) => {
            const match = liveData.find((l: { slug: string }) => l.slug === item.slug);
            return match ? { ...item, score: match.liveScore } : item;
          })
        );
      } catch {
        // 静默保持基准快照
      }
    }
    syncCycleScores();
  }, []);

  const heroCopy = SITE_CONFIG.hero[heroLang];
  const activeGctsCase = SITE_CONFIG.gctsCases[activeCaseIdx];

  // 最新 3 篇产业级研报（按日期倒序自动展示，同日优先锆钛与代理进口核心实操）
  const latestReports = React.useMemo(() => {
    const tieBreak = [
      'zircon-titanium-mine-curtailment-supply-gap-import-routes',
      'commodity-import-agent-long-term-contract-prepayment-landed-cost',
      'titanium-dioxide-surplus-capacity-cycle-trade-diversion',
    ];
    return [...ALL_REPORTS]
      .filter((r) => r.hasContent)
      .sort((a, b) => {
        const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
        if (dateDiff !== 0) return dateDiff;
        const ia = tieBreak.indexOf(a.slug);
        const ib = tieBreak.indexOf(b.slug);
        if (ia !== -1 || ib !== -1) {
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        }
        return a.id.localeCompare(b.id);
      })
      .slice(0, 3);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A1F] selection:bg-[#1B365D]/15 selection:text-[#1B365D]">
      <main>
        {/* 1. 主理人首屏档案 (Principal Editorial Hero) */}
        <section id="hero" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-[1.22fr_0.78fr] gap-12 lg:gap-16 items-start">
            {/* 左侧：主理人身份、复合壁垒宣言与核心入口 */}
            <div className="space-y-8">
              {/* 顶部定位眉题 + 克制中英切换 */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3 text-xs font-medium tracking-wide text-[#9A6B3E]">
                  <span className="w-6 h-[1.5px] bg-[#9A6B3E] shrink-0" />
                  <span>{heroCopy.eyebrow}</span>
                </div>

                <div
                  className="inline-flex items-center rounded-full border border-[#D6CFC2] bg-white p-0.5 text-[11px] font-mono"
                  role="group"
                  aria-label="语言切换"
                >
                  <button
                    type="button"
                    onClick={() => setHeroLang('zh')}
                    className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      heroLang === 'zh'
                        ? 'bg-[#1B365D] text-white font-semibold'
                        : 'text-[#767D8A] hover:text-[#181A1F]'
                    }`}
                  >
                    中
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroLang('en')}
                    className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      heroLang === 'en'
                        ? 'bg-[#1B365D] text-white font-semibold'
                        : 'text-[#767D8A] hover:text-[#181A1F]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* 主理人姓名与核心哲学 */}
              <div className="space-y-4">
                <h1 className="font-serif font-bold tracking-tight text-[#181A1F] leading-[1.15]">
                  <span className="text-4xl sm:text-5xl lg:text-6xl">{heroCopy.name}</span>
                  <span className="block sm:inline sm:ml-4 mt-2 sm:mt-0 text-xl sm:text-2xl lg:text-3xl font-normal text-[#767D8A]">
                    {heroCopy.nameEn}
                  </span>
                </h1>
                <p className="font-serif text-lg sm:text-xl text-[#1B365D] font-semibold tracking-wide">
                  {heroCopy.slogan}
                </p>
              </div>

              {/* 核心复合壁垒宣言 */}
              <p className="text-base sm:text-[17px] text-[#4A515E] max-w-2xl leading-[1.9] border-l-2 border-[#9A6B3E] pl-5">
                {heroCopy.subtitle}
              </p>

              {/* 主次行动按钮 */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about"
                  className="px-6 py-3.5 bg-[#1B365D] hover:bg-[#142947] text-[#F8F6F1] font-semibold text-sm tracking-wide rounded-lg transition-colors inline-flex items-center gap-2 group shadow-sm"
                >
                  {heroCopy.ctaResume}
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <a
                  href="#connect"
                  className="px-6 py-3.5 bg-white hover:bg-[#F1EDE4] border border-[#D6CFC2] text-[#181A1F] font-semibold text-sm tracking-wide rounded-lg transition-colors"
                >
                  {heroCopy.ctaContact}
                </a>
              </div>

              {/* 轻量化直达能力佐证链 */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[#4A515E]">
                <Link
                  href="/intersection/gcts"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B365D] underline underline-offset-4 decoration-[#D6CFC2] hover:decoration-[#1B365D] transition-colors"
                >
                  <Workflow size={13} className="text-[#9A6B3E]" />
                  {heroCopy.ctaGcts}
                </Link>
                <Link
                  href="/cycle-map"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B365D] underline underline-offset-4 decoration-[#D6CFC2] hover:decoration-[#1B365D] transition-colors"
                >
                  <Compass size={13} className="text-[#9A6B3E]" />
                  金属周期地图
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 hover:text-[#1B365D] underline underline-offset-4 decoration-[#D6CFC2] hover:decoration-[#1B365D] transition-colors"
                >
                  <FileText size={13} className="text-[#9A6B3E]" />
                  {heroCopy.ctaReports} ({ALL_REPORTS.length} 篇)
                </Link>
              </div>
            </div>

            {/* 右侧：主理人印章档案卡（代码内已预留一键替换真实商务形象照开关 AUTHOR_INFO.portraitImage） */}
            <aside className="bg-white border border-[#E5E0D5] rounded-2xl p-6 sm:p-7 shadow-[0_14px_38px_-22px_rgba(24,26,31,0.16)] space-y-6">
              {AUTHOR_INFO.portraitImage ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#E5E0D5] bg-[#F1EDE4]">
                  <Image
                    src={AUTHOR_INFO.portraitImage}
                    alt={`${AUTHOR_INFO.name} 商务形象照`}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] p-6 ring-1 ring-inset ring-[#9A6B3E]/15">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-[#1B365D] border-2 border-[#9A6B3E]/60 flex flex-col items-center justify-center text-[#F8F6F1] shrink-0">
                      <span className="font-serif font-bold text-xl leading-none tracking-tight">GW</span>
                      <span className="text-[9px] text-[#E5C9A8] tracking-[0.22em] mt-1 font-mono">Si</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium tracking-wider text-[#9A6B3E]">
                        主理人档案 · PRINCIPAL DOSSIER
                      </div>
                      <div className="font-serif text-xl font-bold text-[#181A1F] mt-0.5">
                        {AUTHOR_INFO.name}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-[#767D8A]">
                        <MapPin size={12} className="text-[#9A6B3E] shrink-0" />
                        <span>{AUTHOR_INFO.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 复合能力三支柱 */}
              <div className="space-y-3">
                <div className="text-[11px] font-medium tracking-wider text-[#767D8A] flex items-center justify-between border-b border-[#E5E0D5] pb-2">
                  <span>复合壁垒结构</span>
                  <span className="font-mono text-[#9A6B3E]">3 PILLARS</span>
                </div>
                <div className="space-y-3">
                  {heroCopy.pillars.map((pillar) => (
                    <div key={pillar.index} className="flex items-start gap-3">
                      <span className="text-xs font-mono font-semibold text-[#9A6B3E] mt-0.5 shrink-0">
                        {pillar.index}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#181A1F]">{pillar.title}</div>
                        <p className="text-xs text-[#767D8A] leading-relaxed mt-0.5">{pillar.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 教育背书落款 */}
              <div className="pt-4 border-t border-[#E5E0D5] flex items-center justify-between text-xs text-[#767D8A]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={14} className="text-[#1B365D]" />
                  香港大学 SPACE · 西安交通大学
                </span>
                <Link href="/about" className="text-[#1B365D] hover:text-[#9A6B3E] font-medium transition-colors">
                  完整履历 →
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. 四项实体硬核战绩锚点 (Hardcore Credentials Strip) */}
        <section aria-label="核心实业战绩" className="border-y border-[#E5E0D5] bg-white/80">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-[#E5E0D5]">
            {heroCopy.metrics.map((metric, idx) => (
              <div key={metric.label} className={idx > 0 ? 'lg:pl-8' : ''}>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1B365D] tabular-nums tracking-tight">
                  {metric.value.replace('{REPORT_COUNT}', String(ALL_REPORTS.length))}
                </div>
                <div className="text-sm font-semibold text-[#181A1F] mt-1.5">{metric.label}</div>
                <div className="text-xs text-[#767D8A] mt-1 leading-relaxed">{metric.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 复合能力佐证体系 (Proof of Work / Evidence Portfolio) */}
        <section id="evidence" className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
            {/* 区块标题 */}
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-medium tracking-wider text-[#9A6B3E]">
                <span className="w-6 h-[1.5px] bg-[#9A6B3E]" />
                能力佐证 · PROOF OF WORK
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181A1F] tracking-tight leading-snug">
                将二十年一线实业经验，沉淀为可稽核的工具、模型与研报
              </h2>
              <p className="text-sm sm:text-base text-[#4A515E] leading-relaxed">
                以下系统与研究均由主理人结合真实跨境矿产贸易与矿冶一线业务独立搭建，作为复合能力与方法论的公开佐证。
              </p>
            </div>

            {/* 佐证 01：旗舰业务工具 GCTS（双实操案例复盘） */}
            <div className="bg-white border border-[#E5E0D5] rounded-2xl p-7 sm:p-10 shadow-[0_12px_36px_-24px_rgba(24,26,31,0.14)]">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="px-2.5 py-1 rounded bg-[#1B365D]/8 text-[#1B365D] font-semibold">
                      佐证 01 · 实操工具
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#F5EFE6] text-[#9A6B3E] font-medium">
                      100% 物理 Excel 公式对齐
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#181A1F] leading-snug">
                      GCTS 关键矿产智能报价与多式联运决策系统
                    </h3>
                    <p className="text-sm text-[#4A515E] leading-[1.85]">
                      跨境矿产贸易的盈亏取决于海陆走廊成本、关税汇率与交割风控的颗粒度把控。GCTS 将一线实操参数固化为可交互报价引擎，支持 EXW / FOB 倒算、雨季红线拦截与脱机 Excel 金融报表一键导出对账。
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href="/intersection/gcts"
                      className="px-5 py-2.5 bg-[#1B365D] hover:bg-[#142947] text-white text-xs font-semibold tracking-wide rounded-lg transition-colors inline-flex items-center gap-2 group"
                    >
                      进入 GCTS 体验舱
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <a
                      href="/gcts/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-[#F8F6F1] hover:bg-[#F1EDE4] border border-[#D6CFC2] text-[#181A1F] text-xs font-semibold tracking-wide rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      全屏独立控制台 <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                {/* 右侧：双脱敏标杆复盘切换 */}
                <div className="rounded-xl bg-[#F8F6F1] border border-[#E5E0D5] p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E0D5]">
                    <span className="text-xs font-semibold text-[#181A1F]">一线实操脱敏复盘</span>
                    <span className="text-[11px] font-medium text-[#9A6B3E]">{activeGctsCase.badge}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {SITE_CONFIG.gctsCases.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveCaseIdx(idx)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                          activeCaseIdx === idx
                            ? 'bg-[#1B365D] text-white border-[#1B365D]'
                            : 'bg-white text-[#4A515E] border-[#E5E0D5] hover:border-[#1B365D]/40'
                        }`}
                      >
                        {item.code}
                      </button>
                    ))}
                  </div>

                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 py-2 border-b border-[#E5E0D5]/70">
                      <dt className="text-[#767D8A] shrink-0">评估标的</dt>
                      <dd className="text-[#181A1F] font-semibold text-right">{activeGctsCase.target}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2 border-b border-[#E5E0D5]/70">
                      <dt className="text-[#767D8A] shrink-0">运输走廊</dt>
                      <dd className="text-[#1B365D] font-semibold text-right">{activeGctsCase.corridor}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2 border-b border-[#E5E0D5]/70">
                      <dt className="text-[#767D8A] shrink-0">对账口径</dt>
                      <dd className="text-[#4A515E] font-medium text-right">{activeGctsCase.reconciliation}</dd>
                    </div>
                    <div className="p-3.5 rounded-lg bg-white border border-[#E5E0D5] space-y-1">
                      <div className="text-[11px] font-semibold text-[#9A6B3E]">实操价值与风控结果</div>
                      <p className="text-xs text-[#4A515E] leading-relaxed">{activeGctsCase.outcome}</p>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* 佐证 02 & 03：量化周期模型 + 深度研报档案（克制双栏，直达独立标签页） */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* 佐证 02：金属周期地图 */}
              <div className="bg-white border border-[#E5E0D5] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded bg-[#1B365D]/8 text-[#1B365D] text-xs font-semibold">
                      佐证 02 · 周期建模
                    </span>
                    <span className="text-xs text-[#767D8A]">覆盖 7 大战略矿种</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-[#181A1F]">全球战略金属周期地图</h3>
                    <p className="text-sm text-[#4A515E] leading-relaxed">
                      结合月度/周度产业供需校准与公开市场价格动量，量化评估铜、锆、稀土、镍、钛、钴、锂的景气位置。
                    </p>
                  </div>

                  {/* 克制编辑风 4 行风向标简表 */}
                  <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
                    {commodities.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/cycle-map/${c.slug}`}
                        className="py-3 flex items-center justify-between gap-4 hover:bg-[#F8F6F1]/80 px-2 -mx-2 rounded transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-semibold text-[#767D8A] w-11">
                            {c.symbol}
                          </span>
                          <span className="text-sm font-semibold text-[#181A1F] group-hover:text-[#1B365D]">
                            {c.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-[11px] px-2 py-0.5 rounded border ${c.tone}`}>
                            {c.phase}
                          </span>
                          <span className="text-sm font-mono font-bold text-[#181A1F] tabular-nums w-12 text-right">
                            {c.score}
                            <span className="text-[10px] text-[#767D8A] font-normal">/100</span>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-[#767D8A]">完整 7 矿种与行情联动见独立页</span>
                  <Link
                    href="/cycle-map"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#9A6B3E] transition-colors group"
                  >
                    进入金属周期地图
                    <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* 佐证 03：44 篇深度研报档案 */}
              <div className="bg-white border border-[#E5E0D5] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded bg-[#F5EFE6] text-[#9A6B3E] text-xs font-semibold">
                      佐证 03 · 深度研报
                    </span>
                    <span className="text-xs text-[#767D8A]">已收录 {ALL_REPORTS.length} 篇产业研报</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-[#181A1F]">产业级深度研报档案</h3>
                    <p className="text-sm text-[#4A515E] leading-relaxed">
                      围绕宏观利率、锆钛与铜供给缺口、跨境代理进口到岸成本与矿业巨头博弈，沉淀体系化一手研究。
                    </p>
                  </div>

                  {/* 最新 3 篇研报标题目录 */}
                  <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
                    {latestReports.map((report) => (
                      <Link
                        key={report.id}
                        href={`/portfolio/${report.slug}`}
                        className="py-3 flex items-center justify-between gap-4 hover:bg-[#F8F6F1]/80 px-2 -mx-2 rounded transition-colors group"
                      >
                        <span className="text-sm font-medium text-[#181A1F] group-hover:text-[#1B365D] truncate">
                          {report.title}
                        </span>
                        <span className="text-xs font-mono text-[#767D8A] shrink-0">{report.date}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Link
                    href="/portfolio/mining-2026"
                    className="inline-flex items-center gap-1.5 text-xs text-[#767D8A] hover:text-[#1B365D] transition-colors"
                  >
                    <Boxes size={14} className="text-[#9A6B3E]" />
                    2026 全球十大矿业巨头博弈大屏 ↗
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#9A6B3E] transition-colors group"
                  >
                    浏览全部 {ALL_REPORTS.length} 篇研报
                    <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 合作边界与直连方式 (Engagement & Contact) */}
        <section id="connect" className="border-t border-[#E5E0D5] bg-[#F1EDE4]/55 py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-medium tracking-wider text-[#9A6B3E]">
                <span className="w-6 h-[1.5px] bg-[#9A6B3E]" />
                商务合作与联系 · ENGAGEMENT
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181A1F] tracking-tight">
                合作边界与直连方式
              </h2>
              <p className="text-sm sm:text-base text-[#4A515E] leading-relaxed">
                面向矿山资源方、下游冶炼与制造企业、供应链资金方及同行伙伴，开放以下具体方向的实业合作与交流。
              </p>
            </div>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
              {/* 左侧：合作边界清单 + 核心业务战壕 */}
              <div className="bg-white border border-[#E5E0D5] rounded-2xl p-7 sm:p-9 space-y-8">
                <div className="space-y-4">
                  <div className="text-xs font-semibold tracking-wider text-[#1B365D]">
                    可直连洽谈的合作方向
                  </div>
                  <div className="space-y-3">
                    {SITE_CONFIG.cooperationScope.map((scope) => (
                      <div
                        key={scope.index}
                        className="flex items-start gap-4 p-4 rounded-xl bg-[#F8F6F1] border border-[#E5E0D5]"
                      >
                        <span className="text-xs font-mono font-bold text-[#9A6B3E] mt-0.5 shrink-0">
                          {scope.index}
                        </span>
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-[#181A1F]">{scope.title}</div>
                          <p className="text-xs text-[#4A515E] leading-relaxed">{scope.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 核心业务战壕 */}
                <div className="space-y-3 pt-4 border-t border-[#E5E0D5]">
                  <div className="text-xs font-semibold tracking-wider text-[#767D8A]">核心业务战壕</div>
                  <div className="space-y-2">
                    {AUTHOR_INFO.focus.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 text-xs py-2 border-b border-[#E5E0D5]/60 last:border-0"
                      >
                        <span className="text-[#181A1F] font-medium">{item}</span>
                        <span className="text-[#9A6B3E] shrink-0">核心实操</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#767D8A]">查看 20 年完整职业时间线与教育背景</span>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#9A6B3E] transition-colors"
                  >
                    进入主理人履历（支持导出 PDF）→
                  </Link>
                </div>
              </div>

              {/* 右侧：公众号二维码与商务联系卡片 */}
              <div className="grid sm:grid-cols-2 gap-6">
                {/* 微信公众号 */}
                <div className="bg-white border border-[#E5E0D5] rounded-2xl p-6 flex flex-col justify-between gap-5">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-xl bg-[#F5EFE6] text-[#9A6B3E]">
                      <Rss size={18} />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#181A1F]">
                        {AUTHOR_INFO.social.officialAccount.name}
                      </div>
                      <div className="text-xs text-[#767D8A]">微信公众号 · 研报更新</div>
                    </div>
                  </div>

                  <div className="aspect-square rounded-xl border border-[#E5E0D5] bg-white p-3">
                    <Image
                      src={AUTHOR_INFO.social.officialAccount.qrCode}
                      alt="硅基大宗公众号二维码"
                      width={280}
                      height={280}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <p className="text-center text-xs text-[#767D8A] bg-[#F8F6F1] py-2 rounded-lg border border-[#E5E0D5]">
                    微信扫码关注 @{AUTHOR_INFO.social.officialAccount.name}
                  </p>
                </div>

                {/* 邮箱 / LinkedIn / X */}
                <div className="flex flex-col gap-4">
                  <a
                    href={`mailto:${AUTHOR_INFO.email}`}
                    className="bg-white border border-[#E5E0D5] hover:border-[#1B365D] rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#767D8A]">
                        <Mail size={13} className="text-[#9A6B3E]" />
                        商务合作邮箱
                      </div>
                      <div className="text-sm font-mono font-semibold text-[#1B365D] truncate">
                        {AUTHOR_INFO.email}
                      </div>
                    </div>
                    <ArrowRight size={15} className="text-[#767D8A] group-hover:text-[#1B365D] shrink-0" />
                  </a>

                  <a
                    href={AUTHOR_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-[#E5E0D5] hover:border-[#1B365D] rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-[#181A1F]">LinkedIn</div>
                      <div className="text-xs text-[#767D8A]">海外产业履历与国际对接</div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#767D8A] group-hover:text-[#1B365D] shrink-0" />
                  </a>

                  <a
                    href={AUTHOR_INFO.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-[#E5E0D5] hover:border-[#1B365D] rounded-2xl p-5 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-[#181A1F]">Twitter / X</div>
                      <div className="text-xs text-[#767D8A]">海外矿产动态与周期观察</div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#767D8A] group-hover:text-[#1B365D] shrink-0" />
                  </a>

                  <div className="bg-[#F8F6F1] border border-[#E5E0D5] rounded-2xl p-5 space-y-1.5">
                    <div className="text-xs font-semibold text-[#181A1F]">常驻坐标与沟通偏好</div>
                    <p className="text-xs text-[#767D8A] leading-relaxed">
                      常驻广州（粤港澳大湾区），深度往返西非与东南亚矿区。商务合作与尽调沟通优先通过邮件或 LinkedIn 联系。
                    </p>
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
