'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export default function Breadcrumbs({ items, variant = 'light' }: BreadcrumbsProps) {
  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="面包屑导航"
      className={`flex items-center space-x-2 text-xs font-medium tracking-wide py-3.5 border-b ${
        isDark ? 'text-white/40 border-white/10' : 'text-[#767D8A] border-[#E5E0D5]'
      }`}
    >
      <Link
        href="/"
        className={`transition-colors flex items-center gap-1.5 group ${
          isDark ? 'hover:text-brand-blue text-white/80' : 'hover:text-[#1B365D] text-[#4A515E]'
        }`}
      >
        <Home
          size={13}
          className={isDark ? 'text-brand-blue/70' : 'text-[#9A6B3E]'}
        />
        <span>硅基大宗 · 首页</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.href}>
            <ChevronRight size={12} className={isDark ? 'text-white/25' : 'text-[#B5AEA2]'} />
            <Link
              href={item.href}
              className={`transition-colors ${
                isLast
                  ? isDark
                    ? 'text-brand-blue font-bold'
                    : 'text-[#1B365D] font-semibold'
                  : isDark
                    ? 'hover:text-white'
                    : 'hover:text-[#181A1F]'
              }`}
            >
              {item.name}
            </Link>
          </React.Fragment>
        );
      })}
    </nav>
  );
}
