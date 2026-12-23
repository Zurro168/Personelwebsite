'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Globe2,
  Mail,
  MapPin,
  Printer,
  Sparkles,
  Compass,
} from 'lucide-react';
import { AUTHOR_INFO } from '@/data/biography';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181A1F] pb-24">
      <style jsx global>{`
        @media print {
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          .no-print {
            display: none !important;
          }
          .resume-grid {
            display: block !important;
          }
          .print-card {
            break-inside: avoid;
            border: 0 !important;
            background: transparent !important;
            box-shadow: none !important;
            color: #000000 !important;
            padding: 10px 0 !important;
          }
          .print-text-dark {
            color: #000000 !important;
          }
          .print-text-muted {
            color: #444444 !important;
          }
          .timeline-line {
            border-left-color: #cccccc !important;
            background-color: #cccccc !important;
          }
          .timeline-dot {
            background-color: #181a1f !important;
            border-color: #181a1f !important;
          }
        }
      `}</style>

      {/* 顶部工具栏 */}
      <div className="no-print border-b border-[#E5E0D5] bg-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4A515E] transition-colors hover:text-[#1B365D]"
          >
            <ArrowLeft size={14} /> 返回主理人首页
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] hover:bg-[#142947] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer shadow-sm"
          >
            <Printer size={14} /> 打印 / 导出 PDF 履历
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">
        <div className="resume-grid grid items-start gap-8 lg:grid-cols-[minmax(300px,0.88fr)_minmax(0,2.12fr)] lg:gap-10">
          {/* 左侧：主理人档案卡 + 联系方式 */}
          <aside className="no-print space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-7 shadow-[0_12px_32px_-20px_rgba(24,26,31,0.12)] space-y-6">
              {/* 商务形象照（已预留一键替换开关）或极简编辑印章卡 */}
              {AUTHOR_INFO.portraitImage ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#E5E0D5] bg-[#F1EDE4]">
                  <Image
                    src={AUTHOR_INFO.portraitImage}
                    alt={`${AUTHOR_INFO.name} 商务形象照`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-4 pb-5 border-b border-[#E5E0D5]">
                  <div className="w-14 h-14 rounded-lg bg-[#1B365D] border-2 border-[#9A6B3E]/50 flex flex-col items-center justify-center text-[#F8F6F1] shrink-0">
                    <span className="font-serif font-bold text-lg leading-none">GW</span>
                    <span className="text-[8px] text-[#E5C9A8] tracking-[0.2em] mt-1 font-mono">Si</span>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium tracking-wider text-[#9A6B3E]">
                      关键矿产实业履历
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-[#181A1F] mt-0.5">
                      {AUTHOR_INFO.name}
                    </h1>
                  </div>
                </div>
              )}

              {AUTHOR_INFO.portraitImage && (
                <div>
                  <div className="text-[11px] font-medium tracking-wider text-[#9A6B3E]">
                    关键矿产实业履历
                  </div>
                  <h1 className="font-serif text-3xl font-bold text-[#181A1F] mt-1">
                    {AUTHOR_INFO.name}
                  </h1>
                </div>
              )}

              <p className="text-sm font-semibold leading-6 text-[#1B365D]">
                {AUTHOR_INFO.job_title}
              </p>

              <p className="border-l-2 border-[#9A6B3E] pl-4 text-sm leading-7 text-[#4A515E]">
                {AUTHOR_INFO.motto}
              </p>

              <div className="grid grid-cols-2 gap-3 border-t border-[#E5E0D5] pt-5 text-xs text-[#4A515E]">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} className="text-[#9A6B3E]" /> 广东广州
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 size={13} className="text-[#9A6B3E]" /> 籍贯山东
                </span>
              </div>
            </div>

            {/* 公开联络方式 */}
            <section
              aria-labelledby="contact"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 space-y-5"
            >
              <div>
                <h2 id="contact" className="text-sm font-bold text-[#181A1F]">
                  公开联络方式
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#767D8A]">
                  商务合作与产业交流请优先使用邮箱或 LinkedIn。
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <a
                  href={`mailto:${AUTHOR_INFO.email}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3.5 py-3 text-[#181A1F] transition-colors hover:border-[#1B365D]"
                >
                  <span className="inline-flex items-center gap-2 text-[#4A515E]">
                    <Mail size={14} className="text-[#9A6B3E]" /> 电子邮箱
                  </span>
                  <span className="truncate font-mono font-semibold text-[#1B365D]">
                    {AUTHOR_INFO.email}
                  </span>
                </a>
                <a
                  href={AUTHOR_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-3.5 py-3 text-[#181A1F] transition-colors hover:border-[#1B365D]"
                >
                  <span className="inline-flex items-center gap-2 text-[#4A515E]">
                    <Globe2 size={14} className="text-[#9A6B3E]" /> LinkedIn
                  </span>
                  <ExternalLink size={13} className="text-[#767D8A]" />
                </a>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] p-3">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E0D5] bg-white p-1">
                  <Image
                    src={AUTHOR_INFO.social.officialAccount.qrCode}
                    alt="硅基大宗公众号二维码"
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#181A1F]">
                    {AUTHOR_INFO.social.officialAccount.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#767D8A]">微信公众号 · 研报更新</p>
                </div>
              </div>
            </section>
          </aside>

          {/* 右侧：完整实业履历主体（含打印专用抬头） */}
          <div className="space-y-8">
            <div className="hidden print:block">
              <h1 className="font-serif text-3xl font-bold text-black">{AUTHOR_INFO.name}</h1>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {AUTHOR_INFO.job_title} | {AUTHOR_INFO.email} | {AUTHOR_INFO.location}
              </p>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{AUTHOR_INFO.motto}</p>
              <hr className="my-4 border-slate-300" />
            </div>

            {/* 核心成果证据 */}
            <section
              aria-labelledby="career-evidence"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-8 print-card"
            >
              <div className="mb-6 flex items-center gap-2.5">
                <Sparkles size={17} className="text-[#9A6B3E] print:text-black" />
                <h2
                  id="career-evidence"
                  className="font-serif text-xl font-bold text-[#181A1F] print-text-dark"
                >
                  核心成果证据
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {AUTHOR_INFO.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] p-4 sm:p-5 print:bg-white print:border-slate-300"
                  >
                    <p className="font-serif text-xl font-bold text-[#1B365D] tabular-nums print-text-dark">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-[#4A515E] print-text-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 核心业务战壕 */}
            <section
              aria-labelledby="operational-focus"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-8 print-card"
            >
              <div className="mb-5 flex items-center gap-2.5 border-b border-[#E5E0D5] pb-4 print:border-slate-200">
                <Compass size={17} className="text-[#1B365D] print:text-black" />
                <h2
                  id="operational-focus"
                  className="font-serif text-xl font-bold text-[#181A1F] print-text-dark"
                >
                  当前核心业务战壕
                </h2>
              </div>
              <div className="grid gap-3">
                {AUTHOR_INFO.focus.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] px-4 py-3 text-sm print:bg-white"
                  >
                    <span className="font-medium text-[#181A1F] print-text-dark">{item}</span>
                    <span className="text-xs font-medium text-[#9A6B3E] shrink-0 print-text-muted">
                      核心实操
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 核心业务履历时间线 */}
            <section
              aria-labelledby="experience"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-8 print-card"
            >
              <div className="mb-8 flex items-center gap-2.5 border-b border-[#E5E0D5] pb-4 print:border-slate-200">
                <Briefcase size={17} className="text-[#1B365D] print:text-black" />
                <h2
                  id="experience"
                  className="font-serif text-xl font-bold text-[#181A1F] print-text-dark"
                >
                  二十余载核心业务履历
                </h2>
              </div>

              <div className="relative space-y-9 pl-6">
                <div className="timeline-line absolute bottom-2 left-[6px] top-2 w-[1.5px] bg-[#D6CFC2]" />
                {AUTHOR_INFO.experience.map((experience) => (
                  <article
                    key={`${experience.company}-${experience.duration}`}
                    className="relative"
                  >
                    <div className="timeline-dot absolute -left-[24px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#1B365D] bg-[#F8F6F1]" />
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-base font-bold text-[#181A1F] print-text-dark">
                          {experience.role}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#1B365D] print-text-muted">
                          {experience.company}
                        </p>
                      </div>
                      <time className="shrink-0 font-mono text-xs text-[#767D8A] print-text-muted">
                        {experience.duration}
                      </time>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[#4A515E] print-text-muted">
                      {experience.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* 专业能力与项目证据 */}
            <section
              aria-labelledby="expertise"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-8 print-card"
            >
              <div className="mb-6 flex items-center gap-2.5 border-b border-[#E5E0D5] pb-4 print:border-slate-200">
                <Sparkles size={17} className="text-[#9A6B3E] print:text-black" />
                <h2
                  id="expertise"
                  className="font-serif text-xl font-bold text-[#181A1F] print-text-dark"
                >
                  专业能力与项目证据
                </h2>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {AUTHOR_INFO.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] p-4 print:border-slate-200 print:bg-white"
                  >
                    <h3 className="text-sm font-bold text-[#181A1F] print-text-dark">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#4A515E] print-text-muted">
                      {skill.evidence}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 教育背景 */}
            <section
              aria-labelledby="education"
              className="rounded-2xl border border-[#E5E0D5] bg-white p-6 sm:p-8 print-card"
            >
              <div className="mb-6 flex items-center gap-2.5 border-b border-[#E5E0D5] pb-4 print:border-slate-200">
                <GraduationCap size={18} className="text-[#1B365D] print:text-black" />
                <h2
                  id="education"
                  className="font-serif text-xl font-bold text-[#181A1F] print-text-dark"
                >
                  教育背景
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {AUTHOR_INFO.education.map((education) => (
                  <div
                    key={`${education.school}-${education.duration}`}
                    className="rounded-xl border border-[#E5E0D5] bg-[#F8F6F1] p-4 print:border-slate-200 print:bg-white"
                  >
                    <h3 className="text-sm font-bold text-[#181A1F] print-text-dark">
                      {education.degree}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-[#1B365D] print-text-muted">
                      {education.school}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#767D8A] print-text-muted">
                      {education.duration}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
