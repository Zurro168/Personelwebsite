'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Activity, Zap, TrendingUp, TrendingDown, RefreshCw, Loader2, Radio } from 'lucide-react';
import { resolveCommodity, type UnifiedCommodityData } from '@/lib/price-adapter';
import { SITE_CONFIG } from '@/data/site-config';
import PriceTicker from '@/components/layout/PriceTicker';

// --- Commodity Metadata ---
const COMMODITIES_META = [
  {
    name: '精炼铜 (Copper)',
    symbol: 'HG=F',
    slug: 'copper',
    description: '核心观察点：现货加工费 TC/RC 罕见跌为负值，矿端断供与冶炼厂倒贴抢矿，算力基建与电网升级需求刚性。',
    labels: ['矿端短缺', 'TC/RC负值', '供不应求']
  },
  {
    name: '海绵锆 (Zirconium)',
    symbol: 'ZR',
    slug: 'zirconium',
    description: '核心观察点：头部矿山挺价使行情处于相对高位，但近一个月下游陶瓷与核电订单采购略有放缓，高位盘整。',
    labels: ['相对高位', '近月偏弱', '精矿挺价']
  },
  {
    name: '氧化镨钕/稀土 (Rare Earth)',
    symbol: 'RE',
    slug: 'rare-earth',
    description: '核心观察点：国家稀土配额指标增速显著收敛，全产业链溯源管控落地，人形机器人微特电机与新能源车永磁刚需推动估值筑底回升。',
    labels: ['配额收紧', '永磁刚需', '筑底回升']
  },
  {
    name: '精炼镍 (Nickel)',
    symbol: 'NI',
    slug: 'nickel',
    description: '核心观察点：印尼HPAL与高冰镍产能持续改写全球成本曲线，欧美澳传统矿山承压关停，印尼RKAB审批节奏与不锈钢弱需求形成低位拉锯。',
    labels: ['印尼成本重塑', 'HPAL放量', '低位拉锯']
  },
  {
    name: '海绵钛 (Titanium)',
    symbol: 'TI',
    slug: 'titanium',
    description: '核心观察点：国内钛白粉与海绵钛产能过剩严重，价格持续走低，行业整体处于成本线以下探底出清阶段。',
    labels: ['持续下跌', '产能过剩', '探底出清']
  },
  {
    name: '电解钴 (Cobalt)',
    symbol: 'CO',
    slug: 'cobalt',
    description: '核心观察点：刚果(金)铜钴伴生矿与印尼MHP副产激增导致全球结构性过剩，三元电池份额受LFP挤压，现货在成本线边缘低位磨底。',
    labels: ['伴生过剩', 'MHP放量', '低位磨底']
  },
  {
    name: '电池级碳酸锂 (Lithium)',
    symbol: 'LI',
    slug: 'lithium',
    description: '核心观察点：近几个月价格经历大幅深跌，边际高成本锂矿逐步关停，下游动力电池去库观望，筑底尚待时日。',
    labels: ['近月大跌', '边际关停', '去库寻底']
  }
];

type CommodityCard = (typeof COMMODITIES_META)[number] & Pick<UnifiedCommodityData, 'score' | 'status' | 'trend' | 'price' | 'change' | 'unit' | 'marketLinkage'>;

export default function CycleMapPortal() {
  const [commodities, setCommodities] = useState<CommodityCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('');

  const loadData = useCallback(async (showRefreshing = false) => {
    if (showRefreshing) setIsRefreshing(true);
    try {
      const data = await Promise.all(
        COMMODITIES_META.map(async (meta) => {
          const resolved = await resolveCommodity(meta.slug);
          return {
            ...meta,
            name: resolved.name || meta.name,
            score: resolved.score,
            status: resolved.status,
            trend: resolved.trend,
            price: resolved.price,
            change: resolved.change,
            unit: resolved.unit,
            marketLinkage: resolved.marketLinkage
          };
        })
      );
      setCommodities(data);
      const now = new Date();
      setLastSyncTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`);
    } catch (err) {
      console.error("Failed to load commodities data:", err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    // 每 60 秒前台静默刷新一次，保持数据实效性
    const timer = setInterval(() => {
      loadData(false);
    }, 60000);
    return () => clearInterval(timer);
  }, [loadData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] text-white flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-brand-blue animate-spin mb-6" />
        <div className="text-xs font-bold tracking-wider text-brand-blue">正在加载周期模型与市场基准数据...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-slate-200">
      {/* 实时大宗商品行情走马灯（从首页迁入周期地图专属页） */}
      <div className="border-b border-white/5 bg-[#0a0f1a]/90">
        <PriceTicker />
      </div>

      <section id="header" className="max-w-7xl mx-auto px-8 pt-10 pb-6 space-y-4">
        {/* 实时高频联动状态横条 */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider">
                产业周期定期校准 · {SITE_CONFIG.modelVersion}
              </span>
              <span className="text-white/20 font-mono text-xs">|</span>
              <span className="text-[11px] text-slate-400">
                基础置信分按周度/月度产业供需校准，并叠加公开市场价格动量辅助参考
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            {lastSyncTime && (
              <span className="text-slate-400 text-[11px]">
                校准时间: <span className="text-white font-bold">{lastSyncTime}</span>
              </span>
            )}
            <button
              onClick={() => loadData(true)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 rounded text-cyan-300 transition-all text-xs cursor-pointer disabled:opacity-50"
              title="点击获取最新行情并重新计算周期指数"
            >
              <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
              <span>{isRefreshing ? '同步中...' : '同步行情'}</span>
            </button>
          </div>
        </div>

        <div className="pt-2">
          <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter">
            金属周期地图 <span className="text-brand-blue">/</span> Cycle Map
          </h1>
          <p className="max-w-3xl text-slate-400 font-light text-xs leading-relaxed mt-2">
            基于“硅基定价模型”（{SITE_CONFIG.modelVersion}），结合定期校准的产业基本面、宏观溢价与公开市场价格动量，追踪关键战略矿产的周期位置与拐点。
          </p>
        </div>
      </section>

      {/* Grid List */}
      <main id="commodities" className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {commodities.map((item) => {
          const scoreDelta = item.marketLinkage?.scoreDelta ?? 0;
          const deltaFormatted = item.marketLinkage?.deltaFormatted ?? item.change;
          const isUp = (item.marketLinkage?.deltaPercent ?? 0) >= 0;

          return (
            <Link 
              key={item.slug} 
              href={`/cycle-map/${item.slug}`}
              className="group block bg-slate-900/30 border border-white/5 rounded-3xl p-10 hover:border-brand-blue/30 transition-all hover:bg-slate-900/50 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute top-0 right-0 w-28 h-28 blur-3xl opacity-5 group-hover:opacity-20 transition-all ${item.trend === 'up' ? 'bg-emerald-500' : item.trend === 'down' ? 'bg-rose-500' : 'bg-brand-blue'}`}></div>
              
              <div className="relative z-10 space-y-6">
                {/* 头部：名称、标的代码与评分 */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-3xl font-black text-white tracking-tight italic group-hover:text-brand-blue transition-colors">
                        {item.name}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white/30 font-mono text-[10px] tracking-widest uppercase">{item.symbol} TICKER</span>
                      {item.marketLinkage && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                          <Radio size={9} className="animate-pulse" /> LIVE LINK
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-baseline justify-end gap-1">
                      <div className={`text-4xl font-black font-mono ${item.score >= 75 ? 'text-emerald-400' : item.score <= 45 ? 'text-rose-400' : 'text-brand-blue'}`}>
                        {item.score}
                      </div>
                      <span className="text-xs text-white/20">/100</span>
                    </div>

                    <div className="flex items-center justify-end gap-1.5 mt-1">
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Cycle Score · 景气信心</div>
                      {scoreDelta !== 0 && (
                        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                          scoreDelta > 0 
                            ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20' 
                            : 'text-rose-300 bg-rose-500/10 border border-rose-500/20'
                        }`}>
                          {scoreDelta > 0 ? `+${scoreDelta}` : scoreDelta} pt
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 市场行情联动信息条 */}
                <div className="p-3 rounded-xl bg-black/30 border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Activity size={12} className="text-brand-blue" />
                      高频行情: <span className="text-slate-200 font-bold">{item.marketLinkage?.tickerName || item.symbol}</span>
                    </span>
                    <span className={`font-bold ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {deltaFormatted}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>
                      参考基准: {item.marketLinkage?.ticker || item.symbol} {item.marketLinkage ? `$${item.marketLinkage.tickerPrice.toFixed(2)}` : ''}
                    </span>
                    <span>
                      模型估算: <strong className="text-slate-300">{item.price}</strong> {item.unit}
                    </span>
                  </div>
                </div>

                {/* 状态与观察点 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {item.trend === 'up' ? (
                      <TrendingUp size={16} className="text-emerald-400 shrink-0" />
                    ) : item.trend === 'down' ? (
                      <TrendingDown size={16} className="text-rose-400 shrink-0" />
                    ) : (
                      <RefreshCw size={16} className="text-brand-blue shrink-0" />
                    )}
                    <span className="text-xs font-bold text-white tracking-widest uppercase">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* 标签 */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.labels.map((label: string) => (
                    <span key={label} className="px-3 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-white/40 font-bold uppercase tracking-wider">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}

        {/* Coming Soon Card */}
        <div className="bg-slate-900/10 border border-dashed border-white/10 rounded-3xl p-10 flex flex-center flex-col justify-center items-center gap-4 text-center group hover:border-brand-gold/30 transition-all">
           <Zap size={32} className="text-white/10 group-hover:text-brand-gold transition-colors" />
           <div className="space-y-1">
              <div className="text-white/30 group-hover:text-white/60 transition-colors font-black text-lg tracking-widest uppercase italic">Tungsten / Tin (钨 / 锡)</div>
              <p className="text-white/10 text-[10px] uppercase tracking-[0.3em]">Strategic Metals Intelligence under preparation</p>
           </div>
        </div>
      </main>

      {/* Data Footer */}
      <footer className="max-w-7xl mx-auto px-8 mt-24 py-12 border-t border-white/5 flex flex-wrap justify-between items-center gap-4 text-slate-500 font-mono text-[10px] tracking-[0.15em]">
        <div className="flex flex-wrap gap-6 sm:gap-10">
          <span>DATA UPDATED: {SITE_CONFIG.lastCalibrated}</span>
          <span>MODEL: {SITE_CONFIG.modelVersion}</span>
          <span>SOURCE: YAHOO FINANCE / COMEX / ASX</span>
        </div>
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-emerald-400" />
          <span className="text-emerald-400 font-bold">PERIODIC AUDIT ACTIVE</span>
        </div>
      </footer>
    </div>
  );
}
