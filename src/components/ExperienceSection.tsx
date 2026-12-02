import { useState } from 'react';
import { ADDITIONAL_EXPERIENCE, EXPERIENCES } from '../data/profileData';

type ViewMode = 'grouped' | 'complete';

export default function ExperienceSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('grouped');

  return (
    <section
      id="experience"
      className="border-b border-slate-800/70 bg-[#0C1222]/58 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + View Mode Toggle */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7DD3FC]">Career History</p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Professional Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
              Progressive infrastructure engineering across high-availability VFX
              production studios and multi-platform enterprise IT environments in
              Pune.
            </p>
          </div>

          <div
            role="group"
            aria-label="Experience detail layout"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-700/60 bg-[#111726]/80 p-1 backdrop-blur-md sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('grouped')}
              className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                viewMode === 'grouped'
                  ? 'bg-[#38BDF8] text-[#07111E] font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Grouped by Pillar
            </button>
            <button
              type="button"
              onClick={() => setViewMode('complete')}
              className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                viewMode === 'complete'
                  ? 'bg-[#38BDF8] text-[#07111E] font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Complete CV List
            </button>
          </div>
        </div>

        {/* Experience Entries */}
        <div className="mt-14 space-y-16">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={exp.id}
              className={
                index > 0 ? 'border-t border-slate-800/80 pt-14' : ''
              }
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Sticky Role Identity & Scope Summary */}
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400 tabular-nums">
                      <span className="text-[#7DD3FC]">{exp.period}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span>{exp.location}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                      {exp.role}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-slate-200">
                      {exp.company}
                    </p>

                    <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                      {exp.durationNote}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-slate-400">
                      {exp.scopeSummary}
                    </p>

                    <div className="mt-6 border-t border-slate-800/80 pt-5">
                      <p className="text-xs font-medium text-slate-400">
                        Primary Scope
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5BA4CF]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right Column: Detailed Responsibilities */}
                <div className="lg:col-span-8">
                  {viewMode === 'grouped' ? (
                    <div className="space-y-8">
                      {exp.responsibilities.map((group, groupIdx) => (
                        <div
                          key={group.category}
                          className="rounded-xl border border-slate-700/55 bg-[#111726]/78 p-6 backdrop-blur-md"
                        >
                          <h4 className="font-display text-base font-semibold text-white">
                            <span className="mr-2 font-mono text-xs font-medium text-[#5BA4CF] tabular-nums">
                              0{groupIdx + 1}.
                            </span>
                            {group.category}
                          </h4>
                          <ul className="mt-4 divide-y divide-slate-800/70">
                            {group.points.map((point) => (
                              <li
                                key={point}
                                className="py-3 text-sm leading-[1.65] text-slate-300 first:pt-0 last:pb-0"
                              >
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-700/55 bg-[#111726]/78 p-6 backdrop-blur-md sm:p-7">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                        <h4 className="font-display text-base font-semibold text-white">
                          Full Responsibility Record
                        </h4>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {exp.allPoints.length} items
                        </span>
                      </div>
                      <ol className="mt-4 divide-y divide-slate-800/70">
                        {exp.allPoints.map((point, idx) => (
                          <li
                            key={point}
                            className="flex items-start gap-4 py-3.5 text-sm leading-[1.65] text-slate-300 first:pt-1 last:pb-0"
                          >
                            <span className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Experience & Field Engagements */}
        <div className="mt-16 border-t border-slate-800/80 pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
              Additional Experience &amp; Field Engagements
            </h3>
            <span className="text-xs text-slate-400">
              Client LAN deployments, hardware support &amp; event IT coordination
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ADDITIONAL_EXPERIENCE.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-700/55 bg-[#111726]/78 p-6 backdrop-blur-md"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-base font-semibold text-white">
                    <span className="mr-2 font-mono text-xs font-medium text-[#5BA4CF] tabular-nums">
                      0{idx + 1}.
                    </span>
                    {item.title}
                  </h4>
                  <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {item.context}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
