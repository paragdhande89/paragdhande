import { useState } from 'react';
import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { ASSETS, PROFILE } from '../data/profileData';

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
  const [photoError, setPhotoError] = useState(false);
  const showProfilePhoto = Boolean(ASSETS.profilePhoto) && !photoError;

  return (
    <section
      id="overview"
      className="relative border-b border-slate-800/70 bg-gradient-to-b from-[#0A0E17]/30 via-[#0A0E17]/40 to-[#0A0E17]/55"
    >
      <div className="mx-auto max-w-[1580px] px-4 pt-14 pb-16 sm:px-6 lg:pt-20 lg:pb-20">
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

          {/* Right Column: Executive Portrait + Infrastructure Footprint Panel */}
          <div className="lg:col-span-5">
            <div className="group/hero relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/55 bg-[#0F1626]/82 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#38BDF8]/40 hover:shadow-[0_18px_40px_-16px_rgba(56,189,248,0.22)]">
              {/* Prominent Executive Portrait Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#0A1324]">
                {showProfilePhoto && ASSETS.profilePhoto ? (
                  <img
                    src={ASSETS.profilePhoto}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div
                    aria-label={`${PROFILE.fullName} profile monogram`}
                    className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#132944] via-[#1B2240] to-[#2B1B42]"
                  >
                    <span className="font-display text-4xl font-semibold tracking-tight text-slate-100">
                      PD
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 px-6 pb-4">
                  <p className="font-display text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-200/90">
                    Bubble Creations Digital Studios · Pune, Maharashtra
                  </p>
                </div>
              </div>

              {/* Structured Scope Ledger */}
              <div className="flex-1 p-6">
                <div className="divide-y divide-slate-800/80">
                  {ARCHITECTURE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="py-2.5 first:pt-0 last:pb-0"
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
