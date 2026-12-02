import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface HeroProps {
  onOpenResume: () => void;
}

const ARCHITECTURE_PILLARS = [
  {
    label: 'Systems & Identity',
    detail: 'Windows Server 2012–2022 · Rocky / CentOS / Ubuntu · Samba AD · GPO',
  },
  {
    label: 'Virtualization & Storage',
    detail: 'VMware ESXi · Proxmox VE · TrueNAS · ReadyNAS · Rsync DR',
  },
  {
    label: 'VFX & Studio Ops',
    detail: 'Thinkbox Deadline · FlexLM / RLM · HP Anyware · FOG PXE',
  },
  {
    label: 'Security & Observability',
    detail: 'TPN Compliance · Sophos Firewall · VLAN / VPN · Graylog',
  },
];

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section
      id="overview"
      className="relative border-b border-slate-800/70 bg-gradient-to-b from-[#0A0E17]/30 via-[#0A0E17]/40 to-[#0A0E17]/55"
    >
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-20">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Primary Action */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#7DD3FC]">
                <span>{PROFILE.rolePrimary}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>{PROFILE.roleSecondary}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin
                    className="h-3.5 w-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                  {PROFILE.locationShort}
                </span>
              </div>

              <h1 className="headline-balance mt-5 font-display text-[clamp(2.4rem,4.5vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-white">
                {PROFILE.fullName}
              </h1>

              <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.7] text-slate-200/90">
                {PROFILE.objective}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#07111E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Inspect Resume PDF</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700/80 bg-[#111726]/75 px-5 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 backdrop-blur-md transition-colors duration-150 hover:border-slate-500 hover:bg-[#161F33]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact Directly</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Translucent Architectural Infrastructure Panel with Geometric Mesh Header */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0F1626]/78 backdrop-blur-md">
              {/* Custom Inline SVG Polygonal Topology Accent (echoing blue-to-violet mesh aesthetic) */}
              <div
                aria-hidden="true"
                className="relative h-28 w-full overflow-hidden border-b border-slate-800/80 bg-gradient-to-r from-[#0E243D]/70 via-[#151C36]/60 to-[#27173E]/70"
              >
                <svg
                  viewBox="0 0 460 120"
                  fill="none"
                  className="h-full w-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <linearGradient
                      id="meshLineGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#5EB3E4" stopOpacity="0.65" />
                      <stop
                        offset="55%"
                        stopColor="#9399D6"
                        stopOpacity="0.55"
                      />
                      <stop
                        offset="100%"
                        stopColor="#C08FD9"
                        stopOpacity="0.65"
                      />
                    </linearGradient>
                  </defs>
                  {/* Interconnected network edges */}
                  <g stroke="url(#meshLineGrad)" strokeWidth="1">
                    <line x1="28" y1="30" x2="112" y2="74" />
                    <line x1="28" y1="30" x2="136" y2="24" />
                    <line x1="112" y1="74" x2="136" y2="24" />
                    <line x1="112" y1="74" x2="218" y2="56" />
                    <line x1="136" y1="24" x2="218" y2="56" />
                    <line x1="136" y1="24" x2="262" y2="20" />
                    <line x1="218" y1="56" x2="262" y2="20" />
                    <line x1="218" y1="56" x2="298" y2="92" />
                    <line x1="112" y1="74" x2="202" y2="106" />
                    <line x1="218" y1="56" x2="202" y2="106" />
                    <line x1="202" y1="106" x2="298" y2="92" />
                    <line x1="262" y1="20" x2="364" y2="48" />
                    <line x1="218" y1="56" x2="364" y2="48" />
                    <line x1="298" y1="92" x2="364" y2="48" />
                    <line x1="364" y1="48" x2="432" y2="26" />
                    <line x1="364" y1="48" x2="424" y2="94" />
                    <line x1="298" y1="92" x2="424" y2="94" />
                  </g>
                  {/* Network nodes */}
                  <circle cx="28" cy="30" r="3.5" fill="#5EB3E4" fillOpacity="0.85" />
                  <circle cx="112" cy="74" r="4.5" fill="#6BB6E3" fillOpacity="0.9" />
                  <circle cx="136" cy="24" r="3" fill="#7CAEE0" fillOpacity="0.75" />
                  <circle cx="218" cy="56" r="5" fill="#9AA0D9" fillOpacity="0.95" />
                  <circle cx="202" cy="106" r="3" fill="#959BD6" fillOpacity="0.7" />
                  <circle cx="262" cy="20" r="3.5" fill="#A598D6" fillOpacity="0.8" />
                  <circle cx="298" cy="92" r="4.5" fill="#B393D8" fillOpacity="0.85" />
                  <circle cx="364" cy="48" r="5" fill="#BE90DA" fillOpacity="0.9" />
                  <circle cx="432" cy="26" r="3" fill="#C994DF" fillOpacity="0.75" />
                  <circle cx="424" cy="94" r="3.5" fill="#C591DC" fillOpacity="0.8" />
                </svg>
                <div className="absolute bottom-3 left-6">
                  <p className="text-xs font-medium text-[#7DD3FC]">
                    Infrastructure Footprint
                  </p>
                </div>
              </div>

              {/* Structured Scope Ledger */}
              <div className="flex-1 p-6">
                <div className="divide-y divide-slate-800/80">
                  {ARCHITECTURE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <div className="text-sm font-semibold text-white">
                        {pillar.label}
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed text-slate-300">
                        {pillar.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip below the Hero Split */}
        <div className="mt-14 border-t border-slate-800/70 pt-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROFILE.keyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between border-t border-slate-800/60 pt-4 sm:border-t-0 sm:pt-0"
              >
                <div className="font-mono text-3xl font-medium tracking-tight text-white tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-100">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
