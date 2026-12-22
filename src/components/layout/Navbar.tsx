'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: '首页', path: '/' },
  { name: '金属周期地图', path: '/cycle-map' },
  { name: '深度研报', path: '/portfolio' },
  { name: '跨界实验', path: '/intersection' },
  { name: '关于', path: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-white/5 sticky top-0 bg-background/80 backdrop-blur-xl z-50">
      <div className="max-w-7xl mx-auto px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-4 group">
          <Link href="/" className="w-9 h-9 bg-cyan-500 rounded flex items-center justify-center text-slate-900 font-black cursor-pointer transition-transform group-hover:rotate-6 group-hover:scale-110 shrink-0 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            Si
          </Link>
          <div className="flex flex-col h-9 justify-center">
            <Link href="/" className="flex flex-col group-hover:opacity-80 transition-opacity">
              <span className="text-lg font-black tracking-tighter text-white leading-none">硅基大宗</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-cyan-500/50 text-[8px] uppercase tracking-[0.2em] font-mono leading-none">AI Intelligence</span>
                <span className="w-0.5 h-0.5 bg-cyan-500/20 rounded-full"></span>
                <span className="text-cyan-500 text-[8px] uppercase tracking-[0.3em] font-black leading-none italic">Terminal</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 text-[13px] font-bold tracking-[0.1em] text-slate-400">
          {navLinks.map((link) => {
            // 首页仅精确匹配，其余栏目支持子路由高亮（例如 /cycle-map/copper 高亮「金属周期地图」）
            const isActive =
              link.path === '/'
                ? pathname === '/'
                : pathname === link.path || pathname.startsWith(`${link.path}/`);
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`transition-all relative group ${isActive ? 'text-brand-blue' : 'hover:text-brand-blue'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-[1px] bg-brand-blue transition-all ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-background/95 backdrop-blur-xl">
          <nav className="flex flex-col px-8 py-6 gap-4">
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
                  className={`text-sm font-bold tracking-[0.1em] py-3.5 transition-colors ${isActive ? 'text-brand-blue' : 'text-white/60 hover:text-white'}`}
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
