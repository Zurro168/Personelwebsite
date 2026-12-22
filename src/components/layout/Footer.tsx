import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site-config';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 sm:px-8 py-14 text-slate-500 text-[11px] tracking-[0.12em] font-mono bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
        {/* 左侧：统一校准口径、模型版本与站点版本 */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-2 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 text-emerald-400 font-bold">
            DATA STATUS: <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> {SITE_CONFIG.lastCalibrated} CALIBRATED
          </span>
          <span className="hidden sm:inline text-white/15">|</span>
          <span className="text-slate-300">MODEL: {SITE_CONFIG.modelVersion}</span>
          <span className="hidden sm:inline text-white/15">|</span>
          <span className="text-slate-400">
            © 2026 硅基大宗 (Silicon Commodity) {SITE_CONFIG.siteVersion}
          </span>
        </div>

        {/* 右侧：全站核心栏目快速导航 */}
        <nav aria-label="页脚导航" className="flex flex-wrap justify-center gap-6 sm:gap-8 text-xs tracking-wider text-slate-400 font-sans">
          <Link href="/" className="hover:text-brand-blue transition-colors">首页</Link>
          <Link href="/cycle-map" className="hover:text-brand-blue transition-colors">金属周期地图</Link>
          <Link href="/portfolio" className="hover:text-brand-blue transition-colors">深度研报</Link>
          <Link href="/intersection" className="hover:text-brand-experiment transition-colors">跨界实验</Link>
          <Link href="/about" className="hover:text-brand-blue transition-colors">关于主理人</Link>
        </nav>
      </div>
    </footer>
  );
}
