import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import {
  ADDITIONAL_EXPERIENCE,
  EARLIER_EXPERIENCE,
  EXPERIENCES,
  type ExperienceItem,
} from '../data/profileData';
import InteractiveCard from './InteractiveCard';

type ViewMode = 'timeline' | 'complete';

interface TimelineEntry {
  id: string;
  step: string;
  period: string;
  duration: string;
  location: string;
  company: string;
  role: string;
  summary: string;
  majorExperience?: ExperienceItem;
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: EXPERIENCES[0].id,
    step: '01',
    period: EXPERIENCES[0].period,
    duration: EXPERIENCES[0].durationNote,
    location: EXPERIENCES[0].location,
    company: EXPERIENCES[0].company,
    role: EXPERIENCES[0].role,
    summary: EXPERIENCES[0].scopeSummary,
    majorExperience: EXPERIENCES[0],
  },
  {
    id: EXPERIENCES[1].id,
    step: '02',
    period: EXPERIENCES[1].period,
    duration: EXPERIENCES[1].durationNote,
    location: EXPERIENCES[1].location,
    company: EXPERIENCES[1].company,
    role: EXPERIENCES[1].role,
    summary: EXPERIENCES[1].scopeSummary,
    majorExperience: EXPERIENCES[1],
  },
  {
    id: 'logic-zone',
    step: '03',
    period: 'Jun 2014 – Jun 2015',
    duration: '1 yr 1 mo',
    location: EARLIER_EXPERIENCE[1].location,
    company: EARLIER_EXPERIENCE[1].organization,
    role: EARLIER_EXPERIENCE[1].title,
    summary: EARLIER_EXPERIENCE[1].detail,
  },
  {
    id: 'daksh-academy',
    step: '04',
    period: 'Jul 2010 – Mar 2016',
    duration: '5 yrs 9 mos',
    location: EARLIER_EXPERIENCE[0].location,
    company: EARLIER_EXPERIENCE[0].organization,
    role: EARLIER_EXPERIENCE[0].title,
    summary: EARLIER_EXPERIENCE[0].detail,
  },
];

export default function ExperienceSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const [activePillars, setActivePillars] = useState<Record<string, number>>({
    'bubble-creations': 0,
    'gnr-solutions': 0,
  });
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {}
  );

  const toggleExpanded = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-b border-slate-800/70 bg-[#0C1222]/58 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1580px] px-4 sm:px-6">
        {/* Section Header + View Mode Toggle */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7DD3FC]">Career History</p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Professional Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300/90">
              Top-to-bottom career progression from foundational hardware
              maintenance to leading enterprise and VFX studio infrastructure in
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
              onClick={() => setViewMode('timeline')}
              className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                viewMode === 'timeline'
                  ? 'bg-[#38BDF8] text-[#07111E] font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Interactive Pillars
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

        {/* Alternating Left-Right Top-to-Bottom Timeline */}
        <div className="relative mt-14">
          {/* Vertical Spine Rail: Left edge on mobile, center on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#38BDF8]/70 via-[#818CF8]/45 to-slate-800/30 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 lg:space-y-16">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const exp = entry.majorExperience;
              const selectedPillarIndex = activePillars[entry.id] ?? 0;
              const isExpanded = Boolean(expandedCards[entry.id]);

              return (
                <div
                  key={entry.id}
                  className="group/item relative grid grid-cols-1 items-start gap-6 pl-11 lg:grid-cols-2 lg:gap-14 lg:pl-0"
                >
                  {/* Center / Rail Milestone Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-5 left-0 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0D1424] font-mono text-xs font-medium text-[#7DD3FC] tabular-nums transition-[border-color,box-shadow,transform,color] duration-200 group-hover/item:scale-105 group-hover/item:border-[#38BDF8] group-hover/item:text-white group-hover/item:shadow-[0_0_20px_rgba(56,189,248,0.35)] lg:top-6 lg:left-1/2 lg:h-9 lg:w-9 lg:-translate-x-1/2"
                  >
                    {entry.step}
                  </div>

                  {/* Horizontal Connector Arm on Desktop */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-10 hidden h-px w-2.5 bg-slate-700/70 transition-colors duration-200 group-hover/item:bg-[#38BDF8]/70 lg:block ${
                      isLeft
                        ? 'right-1/2 mr-[18px]'
                        : 'left-1/2 ml-[18px]'
                    }`}
                  />

                  {/* Opposite-Side Chronology Anchor (Desktop Only) */}
                  <div
                    className={`hidden pt-6 lg:flex lg:flex-col ${
                      isLeft
                        ? 'lg:col-start-2 lg:items-start lg:text-left'
                        : 'lg:col-start-1 lg:row-start-1 lg:items-end lg:text-right'
                    }`}
                  >
                    <span className="font-mono text-sm font-medium text-[#7DD3FC] tabular-nums">
                      {entry.period}
                    </span>
                    <span className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                      {entry.duration}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </span>

                    {/* Compact Scope Preview on the Opposite Side for Major Roles */}
                    {exp && (
                      <div
                        className={`mt-5 max-w-sm border-t border-slate-800/75 pt-4 ${
                          isLeft ? 'text-left' : 'text-right'
                        }`}
                      >
                        <p className="text-xs font-medium text-slate-400">
                          Key Scope
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300/90">
                          {exp.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Alternating Card Side (Left for even, Right for odd) */}
                  <div
                    className={
                      isLeft
                        ? 'lg:col-start-1 lg:row-start-1'
                        : 'lg:col-start-2 lg:row-start-1'
                    }
                  >
                    <InteractiveCard as="article" className="p-6 sm:p-7">
                      {/* Mobile / Tablet Period & Location Header */}
                      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-400 tabular-nums lg:hidden">
                        <span className="text-[#7DD3FC]">{entry.period}</span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span>{entry.duration}</span>
                      </div>

                      {/* Card Title Block */}
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          {entry.company}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {entry.role}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400 lg:hidden">
                          {entry.location}
                        </p>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                        {entry.summary}
                      </p>

                      {/* 3-Step Career Progression inside Bubble Creations */}
                      {exp?.progression && exp.progression.length > 0 && (
                        <div className="mt-5 border-t border-slate-800/80 pt-4">
                          <p className="text-xs font-medium text-slate-400">
                            Role Progression
                          </p>
                          <ol className="mt-3 divide-y divide-slate-800/70">
                            {exp.progression.map((step) => (
                              <li
                                key={`${step.title}-${step.period}`}
                                className="flex flex-col justify-between gap-0.5 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                              >
                                <span className="text-xs font-semibold text-white">
                                  {step.title}
                                </span>
                                <span className="font-mono text-[11px] text-[#7DD3FC] tabular-nums whitespace-nowrap shrink-0">
                                  {step.period} · {step.duration}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* Major Role Responsibilities */}
                      {exp && (
                        <div className="mt-5 border-t border-slate-800/80 pt-5">
                          {viewMode === 'complete' || isExpanded ? (
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-xs font-medium text-slate-400">
                                  Full Responsibility Record
                                </p>
                                <span className="font-mono text-xs text-slate-400 tabular-nums">
                                  {exp.allPoints.length} items
                                </span>
                              </div>
                              <ol className="mt-3 divide-y divide-slate-800/70">
                                {exp.allPoints.map((point, pIdx) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-3 py-2.5 text-xs leading-[1.65] text-slate-300 first:pt-1 last:pb-0 sm:text-sm"
                                  >
                                    <span className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                                      {String(pIdx + 1).padStart(2, '0')}
                                    </span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ol>
                              {viewMode === 'timeline' && (
                                <button
                                  type="button"
                                  onClick={() => toggleExpanded(entry.id)}
                                  className="mt-4 inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-[#7DD3FC] transition-colors hover:text-white"
                                >
                                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Back to pillar view</span>
                                </button>
                              )}
                            </div>
                          ) : (
                            <div>
                              {/* Interactive Pillar Selector */}
                              <div
                                role="tablist"
                                aria-label={`${exp.company} responsibility pillars`}
                                className="flex flex-wrap items-center gap-1.5"
                              >
                                {exp.responsibilities.map((group, gIdx) => {
                                  const isSelected =
                                    selectedPillarIndex === gIdx;
                                  return (
                                    <button
                                      key={group.category}
                                      type="button"
                                      role="tab"
                                      aria-selected={isSelected}
                                      onClick={() =>
                                        setActivePillars((prev) => ({
                                          ...prev,
                                          [entry.id]: gIdx,
                                        }))
                                      }
                                      className={`min-h-8 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                                        isSelected
                                          ? 'bg-[#38BDF8]/18 text-[#7DD3FC] ring-1 ring-[#38BDF8]/40'
                                          : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                                      }`}
                                    >
                                      {group.category.split(',')[0]}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Selected Pillar Points */}
                              <ul className="mt-4 divide-y divide-slate-800/70">
                                {exp.responsibilities[
                                  selectedPillarIndex
                                ]?.points.map((point) => (
                                  <li
                                    key={point}
                                    className="py-2.5 text-xs leading-[1.65] text-slate-300 first:pt-0 last:pb-0 sm:text-sm"
                                  >
                                    {point}
                                  </li>
                                ))}
                              </ul>

                              <button
                                type="button"
                                onClick={() => toggleExpanded(entry.id)}
                                className="mt-4 inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-[#7DD3FC] transition-colors hover:text-white"
                              >
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  View all {exp.allPoints.length}{' '}
                                  responsibilities
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </InteractiveCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Field & Community Experience */}
        <div className="mt-16 border-t border-slate-800/80 pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-xl font-semibold tracking-tight text-white">
              Additional Field &amp; Community Experience
            </h3>
            <span className="text-xs text-slate-400">
              Client LAN deployments, field support &amp; event IT coordination
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ADDITIONAL_EXPERIENCE.map((item, idx) => (
              <InteractiveCard key={item.title} as="article" className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-base font-semibold text-white">
                    <span className="mr-2 font-mono text-xs font-medium text-[#5BA4CF] tabular-nums">
                      0{idx + 1}.
                    </span>
                    {item.title}
                  </h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                    {item.context}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
