'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: '首页', path: '/' },
  { name: '关于履历', path: '/about' },
  { name: '深度研报', path: '/portfolio' },
  { name: '金属周期地图', path: '/cycle-map' },
  { name: '跨界实验', path: '/intersection' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E5E0D5] bg-[#F8F6F1]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-3.5 flex justify-between items-center">
        {/* 极简印章徽 + 硅基大宗 · 王国东 */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <span className="w-9 h-9 rounded-md bg-[#1B365D] border border-[#9A6B3E]/40 flex items-center justify-center text-[#F8F6F1] font-serif font-bold text-base tracking-tight shrink-0 transition-colors group-hover:bg-[#142947]">
            Si
          </span>
          <div className="flex flex-col justify-center">
            <span className="text-[15px] font-serif font-bold tracking-tight text-[#181A1F] leading-tight">
              硅基大宗 <span className="text-[#9A6B3E] font-normal mx-1">·</span> 王国东
            </span>
            <span className="text-[11px] text-[#767D8A] tracking-wide leading-tight mt-0.5">
              关键矿产供应链与产业研究
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-[#4A515E]">
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? pathname === '/'
                : pathname === link.path || pathname.startsWith(`${link.path}/`);
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative py-1 transition-colors ${
                  isActive ? 'text-[#1B365D] font-semibold' : 'hover:text-[#181A1F]'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-[15px] left-0 h-[2px] bg-[#9A6B3E] transition-all ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-[#4A515E] hover:text-[#181A1F] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="切换导航菜单"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E0D5] bg-[#F8F6F1]">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? pathname === '/'
                  : pathname === link.path || pathname.startsWith(`${link.path}/`);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm py-3 border-b border-[#E5E0D5]/60 last:border-0 transition-colors ${
                    isActive ? 'text-[#1B365D] font-semibold' : 'text-[#4A515E] hover:text-[#181A1F]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
