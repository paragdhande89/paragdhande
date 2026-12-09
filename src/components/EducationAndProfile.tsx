import { EDUCATION, PROFILE } from '../data/profileData';
import InteractiveCard from './InteractiveCard';

export default function EducationAndProfile() {
  const { additionalInfo, strengths } = PROFILE;

  return (
    <section
      id="education"
      className="border-b border-slate-800/70 bg-[#0A0E17]/48 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1580px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Education Ledger */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#7DD3FC]">
              Academic Credentials
            </p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Education
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
              Formal computer science and applications progression from
              polytechnic diploma through postgraduate specialization.
            </p>

            <div className="mt-8 divide-y divide-slate-800/80 border-y border-slate-800/80">
              {EDUCATION.map((item) => (
                <div
                  key={`${item.shortCode}-${item.year}`}
                  className="grid grid-cols-1 gap-2 rounded-lg px-2 py-5 transition-colors duration-150 hover:bg-[#111726]/65 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[#5BA4CF] tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.degree}
                      </h3>
                      <span className="font-mono text-xs text-slate-400">
                        ({item.shortCode})
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-300">
                      {item.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.affiliation}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Personal & Language Profile Ledger */}
            <div className="mt-12">
              <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                Additional Information
              </h3>
              <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-400">
                    Languages Spoken
                  </dt>
                  <dd className="mt-1.5 text-sm text-slate-200">
                    {additionalInfo.languages.join(' · ')}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">
                    Personal Details
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200 tabular-nums">
                    DOB: {additionalInfo.dob} · {additionalInfo.maritalStatus} ·{' '}
                    {additionalInfo.gender}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">
                    Current Address
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {additionalInfo.currentAddress}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">
                    Permanent Address
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {additionalInfo.permanentAddress}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right 5 Columns: Professional Strengths */}
          <div className="lg:col-span-5">
            <InteractiveCard className="p-6 sm:p-7">
              <p className="text-xs font-medium text-[#7DD3FC]">
                Working Principles
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                Professional Strengths
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Core operational traits applied across enterprise infrastructure
                support and studio production environments.
              </p>

              <ol className="mt-6 divide-y divide-slate-800/80">
                {strengths.map((strength) => (
                  <li key={strength.index} className="py-4 first:pt-2 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[#5BA4CF] tabular-nums">
                        {strength.index}.
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          {strength.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {strength.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  );
}
