'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, ChevronLeft, ChevronRight, Clock, X, Boxes } from 'lucide-react';
import { ALL_REPORTS } from '@/data/reports';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

// 动态获取所有分类及各分类篇数，确保与 reports.ts 实时同步
const TAGS = ['全部', ...Array.from(new Set(ALL_REPORTS.map(r => r.tag)))];
const TAG_COUNTS: Record<string, number> = {
  '全部': ALL_REPORTS.length,
  ...ALL_REPORTS.reduce<Record<string, number>>((acc, report) => {
    acc[report.tag] = (acc[report.tag] || 0) + 1;
    return acc;
  }, {}),
};

export default function Portfolio() {
  const [activeTag, setActiveTag] = useState('全部');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 6;

  // Smart Sorting: isPinned first, then hasContent, then date descending, then stable secondary key
  const sortedReports = useMemo(() => [...ALL_REPORTS].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    if (a.hasContent !== b.hasContent) return a.hasContent ? -1 : 1;
    const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (dateDiff !== 0) return dateDiff;
    return a.id.localeCompare(b.id) || a.slug.localeCompare(b.slug);
  }), []);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return sortedReports
      .filter(r => {
        const matchesTag = activeTag === '全部' || r.tag === activeTag;
        if (!matchesTag) return false;
        if (!q) return true;

        const titleMatch = r.title.toLowerCase().includes(q);
        const tagMatch = r.tag.toLowerCase().includes(q);
        const slugMatch = r.slug.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
        const descMatch = r.description.toLowerCase().includes(q);

        return titleMatch || tagMatch || slugMatch || descMatch;
      })
      .sort((a, b) => {
        if (!q) return 0;

        const getScore = (item: typeof a) => {
          let score = 0;
          const title = item.title.toLowerCase();
          const tag = item.tag.toLowerCase();
          const slug = item.slug.toLowerCase();
          const desc = item.description.toLowerCase();

          if (title.startsWith(q)) score += 100;
          else if (title.includes(q)) score += 80;

          if (tag.includes(q)) score += 40;
          if (slug.includes(q)) score += 30;
          if (desc.includes(q)) score += 10;

          return score;
        };

        return getScore(b) - getScore(a);
      });
  }, [sortedReports, activeTag, searchQuery]);

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const currentReports = filteredReports.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A1F]">
      {/* Page Header */}
      <section id="header" className="py-12 bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-medium tracking-wider text-[#9A6B3E]">
              <span className="w-6 h-[1.5px] bg-[#9A6B3E]" />
              产业研究档案 · RESEARCH ARCHIVE
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#181A1F] tracking-tight">
              深度研报档案
            </h1>
            <p className="text-[#4A515E] max-w-2xl text-sm leading-relaxed">
              以第一性原理拆解大宗商品背后的物理供需与资本逻辑。全站共收录 {ALL_REPORTS.length} 篇主理人原创产业级深度研报。
            </p>
          </div>

          <div className="flex items-center bg-[#F8F6F1] p-1.5 rounded-xl border border-[#D6CFC2] focus-within:border-[#1B365D] transition-colors w-full md:w-auto">
            <input
              type="text"
              placeholder="搜索标题、金属或关键词..."
              className="bg-transparent px-3 py-2 outline-none text-xs text-[#181A1F] placeholder:text-[#767D8A] w-full sm:w-64"
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              value={searchQuery}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setCurrentPage(1); }}
                className="p-1.5 text-[#767D8A] hover:text-[#181A1F] transition-colors mr-1 cursor-pointer"
                aria-label="清空搜索"
              >
                <X size={14} />
              </button>
            )}
            <span className="p-2 bg-[#1B365D] text-white rounded-lg shrink-0">
              <Search size={15} />
            </span>
          </div>
        </div>
      </section>

      {/* 分类吸顶栏 */}
      <section id="categories" className="sticky top-[65px] z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar py-3">
            {TAGS.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => { setActiveTag(tag); setCurrentPage(1); }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                  activeTag === tag
                    ? 'bg-[#1B365D] border-[#1B365D] text-white'
                    : 'bg-white border-[#E5E0D5] text-[#4A515E] hover:border-[#1B365D]/40 hover:text-[#181A1F]'
                }`}
              >
                {tag} <span className="opacity-70 font-mono text-[11px]">({TAG_COUNTS[tag] ?? 0})</span>
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2 text-[#767D8A] shrink-0">
            <Filter size={13} className="text-[#9A6B3E]" />
            <span className="text-xs font-mono">
              共匹配 <strong className="text-[#181A1F]">{filteredReports.length}</strong> 篇
            </span>
          </div>
        </div>
      </section>

      {/* Breadcrumbs + 矿业巨头可视化入口 */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex-1">
          <Breadcrumbs items={[{ name: '深度研报', href: '/portfolio' }]} variant="light" />
        </div>
        <Link
          href="/portfolio/mining-2026"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#E5E0D5] hover:border-[#1B365D] text-xs font-medium text-[#1B365D] transition-colors shrink-0 w-fit"
        >
          <Boxes size={14} className="text-[#9A6B3E]" />
          2026 全球十大矿业巨头博弈大屏 →
        </Link>
      </div>

      {/* Reports Grid */}
      <main id="reports" className="max-w-7xl mx-auto px-6 sm:px-8 py-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {currentReports.map((report) => (
            <article
              key={report.id}
              className={`group flex flex-col justify-between bg-white rounded-2xl border border-[#E5E0D5] hover:border-[#1B365D]/40 overflow-hidden transition-all shadow-[0_8px_24px_-18px_rgba(24,26,31,0.12)] ${
                report.hasContent ? 'opacity-100' : 'opacity-65'
              }`}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E5E0D5] bg-[#F1EDE4]">
                  {report.hasContent ? (
                    <Link href={`/portfolio/${report.slug}`} className="block w-full h-full">
                      <img
                        src={report.image}
                        alt={report.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                  ) : (
                    <img
                      src={report.image}
                      alt={report.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-50 grayscale"
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded bg-[#F8F6F1]/95 border border-[#E5E0D5] text-[#1B365D] text-[10px] font-semibold tracking-wide">
                      {report.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center text-[11px] text-[#767D8A] font-mono">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} className="text-[#9A6B3E]" /> {report.readTime}
                    </span>
                    <span>{report.date}</span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-[#181A1F] group-hover:text-[#1B365D] transition-colors leading-snug line-clamp-2">
                    {report.hasContent ? (
                      <Link href={`/portfolio/${report.slug}`}>{report.title}</Link>
                    ) : (
                      <span>{report.title}</span>
                    )}
                  </h2>
                  <p className="text-xs text-[#4A515E] line-clamp-3 leading-relaxed">
                    {report.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#E5E0D5] bg-[#F8F6F1]/50 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#767D8A]">#{report.id}</span>
                {report.hasContent ? (
                  <Link
                    href={`/portfolio/${report.slug}`}
                    className="text-[#1B365D] hover:text-[#9A6B3E] text-xs font-semibold transition-colors inline-flex items-center gap-1"
                  >
                    阅读全文 →
                  </Link>
                ) : (
                  <span className="text-[#767D8A] text-[11px]">整理中</span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 pt-10 border-t border-[#E5E0D5] flex items-center justify-center gap-8">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-3 bg-white border border-[#D6CFC2] rounded-full text-[#4A515E] hover:text-[#1B365D] hover:border-[#1B365D] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="上一页"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-3 text-sm font-mono">
              <span className="text-[#1B365D] font-bold">{currentPage}</span>
              <span className="text-[#B5AEA2]">/</span>
              <span className="text-[#767D8A]">{totalPages}</span>
            </div>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-3 bg-white border border-[#D6CFC2] rounded-full text-[#4A515E] hover:text-[#1B365D] hover:border-[#1B365D] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              aria-label="下一页"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {currentReports.length === 0 && (
          <div className="py-20 text-center space-y-3">
            <div className="text-[#D6CFC2] text-5xl font-serif">∅</div>
            <p className="text-[#767D8A] text-sm">未找到匹配的研报，请尝试更换关键词或分类。</p>
          </div>
        )}
      </main>
    </div>
  );
}
