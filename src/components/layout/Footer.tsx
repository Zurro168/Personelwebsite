import React from 'react';
import Link from 'next/link';
import { AUTHOR_INFO } from '@/data/biography';

export default function Footer() {
  return (
    <footer className="no-print border-t border-[#E5E0D5] bg-[#F1EDE4]/70 px-6 sm:px-8 py-12 text-[#767D8A] text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* 左侧：极简版权与专业落款 */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="font-serif font-semibold text-[#181A1F]">
            © {AUTHOR_INFO.copyright.year} 王国东 · 硅基大宗
          </span>
          <span className="hidden sm:inline text-[#D6CFC2]">|</span>
          <span>关键矿产跨境供应链与产业研究档案</span>
        </div>

        {/* 右侧：导航与直连邮箱 */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#4A515E]">
          <Link href="/" className="hover:text-[#1B365D] transition-colors">首页</Link>
          <Link href="/about" className="hover:text-[#1B365D] transition-colors">关于履历</Link>
          <Link href="/portfolio" className="hover:text-[#1B365D] transition-colors">深度研报</Link>
          <Link href="/cycle-map" className="hover:text-[#1B365D] transition-colors">金属周期地图</Link>
          <Link href="/intersection" className="hover:text-[#1B365D] transition-colors">跨界实验</Link>
          <a
            href={`mailto:${AUTHOR_INFO.email}`}
            className="text-[#9A6B3E] hover:text-[#1B365D] font-mono transition-colors"
          >
            {AUTHOR_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
