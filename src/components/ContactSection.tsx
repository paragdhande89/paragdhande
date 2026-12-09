import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { ASSETS, PROFILE } from '../data/profileData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const buildMailtoHref = () => {
    const subjectParts = ['Infrastructure Opportunity / Inquiry'];
    if (senderOrg.trim()) {
      subjectParts.push(`— ${senderOrg.trim()}`);
    }
    const bodyLines = [
      `Hello Parag,`,
      '',
      message.trim() ||
        'I reviewed your Senior System Administrator profile and would like to connect regarding an infrastructure role.',
      '',
      senderName.trim()
        ? `Best regards,\n${senderName.trim()}${
            senderOrg.trim() ? `\n${senderOrg.trim()}` : ''
          }`
        : 'Best regards,',
    ];

    const params = new URLSearchParams({
      subject: subjectParts.join(' '),
      body: bodyLines.join('\n'),
    });
    return `mailto:${PROFILE.email}?${params.toString()}`;
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormFeedback('Please enter your name and a brief message first.');
      return;
    }
    setFormFeedback('Opening your default email client with this message.');
    window.location.href = buildMailtoHref();
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${PROFILE.email}`,
      `Subject: Infrastructure Inquiry${senderOrg.trim() ? ` — ${senderOrg.trim()}` : ''}`,
      '',
      `Hello Parag,`,
      '',
      message.trim() ||
        'I reviewed your Senior System Administrator profile and would like to connect.',
      '',
      senderName.trim()
        ? `Best regards,\n${senderName.trim()}${
            senderOrg.trim() ? `\n${senderOrg.trim()}` : ''
          }`
        : 'Best regards,',
    ].join('\n');

    await handleCopy('draft', draft);
    setFormFeedback('Formatted inquiry copied to clipboard.');
  };

  return (
    <section id="contact" className="bg-[#0C1222]/60 pt-20 pb-12 lg:pt-24">
      <div className="mx-auto max-w-[1580px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 Columns: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#7DD3FC]">Get in Touch</p>
            <h2 className="headline-balance mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Direct Contact
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
              Available for Senior System Administrator, IT Infrastructure
              Engineer, and studio systems operations opportunities in Pune and
              across India.
            </p>

            <div className="mt-8 divide-y divide-slate-800/80 border-y border-slate-800/80">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate font-mono text-sm text-slate-100 transition-colors hover:text-[#7DD3FC]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phones Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phone</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-slate-100 tabular-nums">
                    <a
                      href="tel:+918087390984"
                      className="transition-colors hover:text-[#7DD3FC]"
                    >
                      {PROFILE.phones[0]}
                    </a>
                    <span aria-hidden="true" className="text-slate-600">
                      /
                    </span>
                    <a
                      href="tel:+919407154542"
                      className="transition-colors hover:text-[#7DD3FC]"
                    >
                      {PROFILE.phones[1]}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phones[0])}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-400">
                    LinkedIn
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm text-slate-100 transition-colors hover:text-[#7DD3FC]"
                  >
                    <span className="truncate">{PROFILE.linkedinHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Location Row */}
              <div className="py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Location</span>
                </div>
                <p className="mt-1 text-sm text-slate-200">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Direct Resume Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#111726] px-4 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500"
              >
                <FileText className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                <span>Preview CV PDF</span>
              </button>
              <a
                href={ASSETS.resumePdf}
                download="Parag_Pramod_Dhande_Senior_System_Administrator_Resume.pdf"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-600 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Working Email Inquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-xl border border-slate-700/55 bg-[#111726]/78 p-6 backdrop-blur-md sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Direct Message
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Compose a message below to open directly in your email client or
                copy a ready-to-send outreach note.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formFeedback) setFormFeedback(null);
                    }}
                    placeholder="e.g. Rajesh Kulkarni"
                    className="mt-2 min-h-11 w-full rounded-lg border border-slate-800 bg-[#0A0E17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Company / Organization (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="e.g. Studio / IT Team"
                    className="mt-2 min-h-11 w-full rounded-lg border border-slate-800 bg-[#0A0E17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formFeedback) setFormFeedback(null);
                  }}
                  placeholder="Share role details, infrastructure requirements, or interview availability..."
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-[#0A0E17] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              {formFeedback && (
                <p
                  role="status"
                  className="mt-4 text-xs font-medium text-[#7DD3FC]"
                >
                  {formFeedback}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#07111E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  {copiedKey === 'draft' ? (
                    <>
                      <Check className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copied Draft</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div>
            <span className="font-medium text-slate-200">
              {PROFILE.fullName}
            </span>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              ·
            </span>
            <span>{PROFILE.rolePrimary}</span>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              ·
            </span>
            <span>{PROFILE.locationShort}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="#overview"
              className="transition-colors hover:text-slate-100 whitespace-nowrap"
            >
              Back to top
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-100 whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={ASSETS.resumePdf}
              download="Parag_Pramod_Dhande_Senior_System_Administrator_Resume.pdf"
              className="transition-colors hover:text-slate-100 whitespace-nowrap"
            >
              Resume PDF
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
