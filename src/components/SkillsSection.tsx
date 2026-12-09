import { Fragment, useMemo, useRef, useState } from 'react';
import { Search, Server, X } from 'lucide-react';
import {
  INFRASTRUCTURE_SHOWCASE,
  SKILL_DOMAINS,
  SKILL_GROUPS,
  type SkillGroupId,
} from '../data/profileData';
import InteractiveCard from './InteractiveCard';

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));

  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark
        key={idx}
        className="rounded-sm bg-[#38BDF8]/25 px-0.5 text-white"
      >
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export default function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<SkillGroupId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const skillLedgerRef = useRef<HTMLDivElement | null>(null);

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return SKILL_DOMAINS.filter((domain) => {
      const matchesGroup =
        selectedGroup === 'all' || domain.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!q) return true;

      return (
        domain.title.toLowerCase().includes(q) ||
        domain.summary.toLowerCase().includes(q) ||
        domain.items.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [selectedGroup, searchQuery]);

  const handleReset = () => {
    setSelectedGroup('all');
    setSearchQuery('');
  };

  const handleSelectShowcaseCard = (group: Exclude<SkillGroupId, 'all'>) => {
    setSelectedGroup((prev) => (prev === group ? 'all' : group));
    setSearchQuery('');
    skillLedgerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  };

  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#0A0E17]/48 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1580px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7DD3FC]">
              Technical Capabilities &amp; Systems
            </p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Core Technical Skills
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300/90">
              Hands-on administration across enterprise workstations, managed
              network switches, virtualization racks, 100TB+ NAS storage, VFX
              render farms, and physical security hardware.
            </p>
          </div>

          {/* Search input for instant skill lookup */}
          <div className="w-full lg:w-80">
            <label htmlFor="skill-search" className="sr-only">
              Search technical skills
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="skill-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter stack (e.g. Proxmox, TPN, Samba)"
                className="min-h-11 w-full rounded-lg border border-slate-700/70 bg-[#111726]/80 py-2.5 pr-9 pl-10 text-sm text-slate-100 placeholder:text-slate-400 backdrop-blur-md transition-colors focus:border-[#38BDF8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 6-Card IT Hardware & Infrastructure Visual Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INFRASTRUCTURE_SHOWCASE.map((item) => {
            const isSelected = selectedGroup === item.group;
            const imgFailed = failedImages[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectShowcaseCard(item.group)}
                aria-pressed={isSelected}
                className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                  isSelected
                    ? 'border-[#38BDF8] bg-[#131E33]/90 shadow-[0_14px_34px_-12px_rgba(56,189,248,0.28)]'
                    : 'border-slate-700/60 bg-[#111726]/80 hover:border-[#38BDF8]/50 hover:shadow-[0_16px_38px_-14px_rgba(56,189,248,0.22)]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1424]">
                  {!imgFailed ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#132944] via-[#171E36] to-[#28183D] p-6 text-slate-300">
                      <Server className="h-7 w-7 text-[#7DD3FC]" aria-hidden="true" />
                      <span className="text-xs font-medium">{item.title}</span>
                    </div>
                  )}

                  {/* Subtle top hairline sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  {/* Measured contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080C14]/92 via-[#0A0E17]/30 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-display text-base font-semibold text-white transition-colors duration-150 group-hover:text-[#BAE6FD]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Filter Tabs */}
        <div
          ref={skillLedgerRef}
          className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800/70 pt-10 sm:flex-row sm:items-center"
        >
          <div
            role="tablist"
            aria-label="Skill domain categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700/60 bg-[#111726]/80 p-1.5 backdrop-blur-md"
          >
            {SKILL_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                    active
                      ? 'bg-[#38BDF8] text-[#07111E] font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-slate-300/85 tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredDomains.length} of {SKILL_DOMAINS.length} domains
          </div>
        </div>

        {/* Domain Grid (Zero-Pill Clean Typographic Presentation) */}
        {filteredDomains.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDomains.map((domain) => (
              <InteractiveCard
                key={domain.id}
                as="article"
                className="flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white transition-colors duration-150 group-hover/card:text-[#BAE6FD]">
                      <span className="mr-2 font-mono text-sm font-medium text-[#5BA4CF] tabular-nums">
                        {domain.index}.
                      </span>
                      {highlightMatch(domain.title, searchQuery)}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {highlightMatch(domain.summary, searchQuery)}
                  </p>

                  <div className="mt-4 border-t border-slate-800/80 pt-4 text-sm leading-relaxed text-slate-200">
                    {domain.items.map((item, idx) => (
                      <Fragment key={item}>
                        <span>{highlightMatch(item, searchQuery)}</span>
                        {idx < domain.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="mx-2 text-slate-600"
                          >
                            ·
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-slate-700/60 bg-[#111726]/80 p-10 text-center backdrop-blur-md">
            <p className="text-base font-medium text-slate-200">
              No skill domains matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Try searching for a platform such as Windows Server, Proxmox,
              TrueNAS, Sophos, Deadline, Graylog, or FOG.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-10 items-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
