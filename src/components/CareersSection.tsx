import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CAREER_ROLE_OPTIONS, COMPANY_CONTACT, FEATURED_ROLE } from '../data/companyData';

interface CareersSectionProps {
  onProposeCollaboration: () => void;
}

interface DraftSummary {
  subject: string;
  body: string;
  mailtoHref: string;
}

export function CareersSection({ onProposeCollaboration }: CareersSectionProps) {
  const careerNameInputRef = useRef<HTMLInputElement>(null);

  const [copiedPosting, setCopiedPosting] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [roleOfInterest, setRoleOfInterest] = useState<string>(CAREER_ROLE_OPTIONS[0]);
  const [intro, setIntro] = useState('');
  const [formError, setFormError] = useState('');
  const [draft, setDraft] = useState<DraftSummary | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const handleCopyHiringPost = async () => {
    const postingText = `${COMPANY_CONTACT.name} — Hiring: ${FEATURED_ROLE.title}\n\n${FEATURED_ROLE.intro}\n\nHighlights:\n${FEATURED_ROLE.highlights.map((h) => `- ${h}`).join('\n')}\n\nContact: ${COMPANY_CONTACT.email} | ${COMPANY_CONTACT.landline}`;
    try {
      await navigator.clipboard.writeText(postingText);
      setCopiedPosting(true);
      window.setTimeout(() => setCopiedPosting(false), 2200);
    } catch {
      setCopiedPosting(false);
    }
  };

  const scrollToCareerForm = () => {
    careerNameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      careerNameInputRef.current?.focus({ preventScroll: true });
    }, 250);
  };

  const handlePrepareApplication = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedIntro = intro.trim();

    if (!trimmedName || !trimmedEmail || !trimmedIntro) {
      setFormError('Please fill in your full name, email address, and a short introduction.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    const subject = `Career Enquiry — ${roleOfInterest} (${trimmedName})`;
    const body = [
      'Dear Greatsource Corporation Hiring Team,',
      '',
      `My name is ${trimmedName}, and I am writing to enquire about the ${roleOfInterest} role.`,
      '',
      trimmedIntro,
      '',
      `Contact email: ${trimmedEmail}`,
      '(CV attached)',
    ].join('\n');

    const mailtoHref = `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ subject, body, mailtoHref });
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`To: ${COMPANY_CONTACT.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleShareAction = async (channel: 'facebook' | 'linkedin' | 'copy' | 'native') => {
    const shareUrl = window.location.href;
    const shareText = 'Greatsource Corporation — Trusted recovery. Respectful relationships.';

    if (channel === 'copy') {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShareStatus('Page link copied to clipboard.');
      } catch {
        setShareStatus('Copy the address from your browser bar to share.');
      }
      window.setTimeout(() => setShareStatus(null), 2600);
      return;
    }

    if (channel === 'native') {
      if (navigator.share) {
        try {
          await navigator.share({
            title: COMPANY_CONTACT.name,
            text: shareText,
            url: shareUrl,
          });
          setShareStatus('Shared successfully.');
        } catch {
          setShareStatus(null);
        }
      } else {
        try {
          await navigator.clipboard.writeText(`${shareText} — ${shareUrl}`);
          setShareStatus('Share text and link copied to clipboard.');
        } catch {
          setShareStatus('Copy the address from your browser bar to share.');
        }
      }
      window.setTimeout(() => setShareStatus(null), 2600);
      return;
    }

    try {
      const shareCopy =
        channel === 'facebook'
          ? `Share on Facebook: ${shareText} (${shareUrl})`
          : `Share on LinkedIn: ${shareText} (${shareUrl})`;
      await navigator.clipboard.writeText(shareCopy);
      setShareStatus(
        channel === 'facebook'
          ? 'Link copied and ready to paste on Facebook.'
          : 'Link copied and ready to paste on LinkedIn.'
      );
      window.setTimeout(() => setShareStatus(null), 2600);
    } catch {
      setShareStatus('Copy the address from your browser bar to share.');
    }
  };

  return (
    <>
      {/* 04. Careers at Greatsource */}
      <section
        id="careers"
        aria-labelledby="careers-heading"
        className="bg-[#F4F4F1] border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-[#E5E5E0]">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                04. Careers at Greatsource
              </p>
              <h2
                id="careers-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                A career built
                <br />
                on good conversations.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] leading-relaxed text-[#5E6268] max-w-xs lg:ml-auto">
                Bring a professional voice.
                <br />
                Help people find a way forward.
              </p>
            </div>
          </div>

          {/* Open Role Split */}
          <div className="py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-[#E5E5E0]">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold text-[#141517] tracking-wide mb-3">
                We&apos;re hiring
              </p>
              <h3 className="text-2xl lg:text-[26px] font-semibold text-[#141517] leading-snug">
                {FEATURED_ROLE.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#5E6268] max-w-sm">
                {FEATURED_ROLE.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToCareerForm}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  <span>Enquire about a role</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyHiringPost}
                  className="inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  {copiedPosting ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hiring post copied</span>
                    </>
                  ) : (
                    <>
                      <span>Copy hiring post</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold text-[#757980] tracking-wide mb-3">
                The work, at a glance
              </p>
              <p className="text-[14px] lg:text-[15px] leading-[1.72] text-[#5E6268]">
                {FEATURED_ROLE.workOverview}
              </p>

              <ul className="mt-5 space-y-2 text-[13px] text-[#141517]">
                {FEATURED_ROLE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#8E9299] select-none">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[12px] leading-relaxed text-[#757980] max-w-lg">
                {FEATURED_ROLE.disclaimer}
              </p>
            </div>
          </div>

          {/* Your Next Chapter — Application Draft Form */}
          <div className="pt-12 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                Your next chapter
              </p>
              <h3 className="text-2xl lg:text-[28px] font-semibold text-[#141517] leading-snug">
                Let&apos;s hear from you.
              </h3>
              <p className="mt-4 text-[14px] leading-[1.7] text-[#5E6268] max-w-sm">
                Introduce yourself and tell us which role interests you. We&apos;ll prepare a clean
                application draft ready for you to review and send.
              </p>
              <p className="mt-3 text-[12px] leading-relaxed text-[#757980] max-w-sm">
                Attach your CV in your email app before sending. We&apos;ll use the company&apos;s
                general contact address for this initial enquiry.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handlePrepareApplication} noValidate className="space-y-4">
                {formError && (
                  <p
                    role="alert"
                    className="text-[12px] font-medium text-[#8F1D2C] bg-white border border-[#8F1D2C]/25 px-4 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                    >
                      Full name <span className="text-[#B48A00]">*</span>
                    </label>
                    <input
                      ref={careerNameInputRef}
                      id="career-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-white border border-[#DCDCD6] focus:outline-none focus:border-[#141517]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                    >
                      Email <span className="text-[#B48A00]">*</span>
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-white border border-[#DCDCD6] focus:outline-none focus:border-[#141517]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-role"
                    className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                  >
                    Role of interest
                  </label>
                  <select
                    id="career-role"
                    value={roleOfInterest}
                    onChange={(e) => setRoleOfInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-white border border-[#DCDCD6] focus:outline-none focus:border-[#141517]"
                  >
                    {CAREER_ROLE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="career-intro"
                    className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                  >
                    A short introduction <span className="text-[#B48A00]">*</span>
                  </label>
                  <textarea
                    id="career-intro"
                    rows={4}
                    required
                    value={intro}
                    onChange={(e) => setIntro(e.target.value)}
                    placeholder="Tell us a little about yourself and your relevant experience..."
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-white border border-[#DCDCD6] focus:outline-none focus:border-[#141517] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-5 py-3.5 inline-flex items-center justify-between text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  <span>Prepare application email</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="text-[11px] text-[#757980]">
                  You&apos;ll review and send the email yourself. This page does not upload or store
                  your CV.
                </p>
              </form>

              {/* Prepared Draft Preview */}
              {draft && (
                <div className="mt-6 bg-white border border-[#DCDCD6] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E5E0]">
                    <p className="text-[12px] font-semibold text-[#141517]">
                      Application draft ready · To: {COMPANY_CONTACT.email}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDraft(null)}
                      className="text-[12px] text-[#757980] hover:text-[#141517] cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="mt-3 text-[12px] font-medium text-[#141517]">
                    Subject: {draft.subject}
                  </p>
                  <pre className="mt-2 text-[12px] leading-relaxed text-[#5E6268] whitespace-pre-wrap font-sans bg-[#F4F4F1] p-3.5">
                    {draft.body}
                  </pre>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={draft.mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-semibold text-white bg-[#141517] hover:bg-[#2A2D31] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#F2C900]" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold text-[#141517] border border-[#DCDCD6] hover:border-[#141517] transition-colors cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy draft text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 05. Collaborate With Us */}
      <section
        id="collaborate"
        aria-labelledby="collaborate-heading"
        className="bg-white border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                05. Collaborate with us
              </p>
              <h2
                id="collaborate-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                Good partnerships
                <br />
                start with a conversation.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-5">
              <h3 className="text-lg lg:text-[19px] font-medium text-[#141517] leading-snug">
                Have a business, content or social media collaboration in mind?
              </h3>
              <p className="mt-3 text-[14px] lg:text-[15px] leading-[1.7] text-[#5E6268] max-w-lg">
                Introduce your organization, audience and proposed project. Let&apos;s discuss
                whether it&apos;s a fit for Greatsource.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onProposeCollaboration}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  <span>Propose a collaboration</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Gold Share Band */}
      <section aria-label="Share Greatsource Corporation" className="bg-[#F2C900] text-[#141517]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#141517]/75 mb-1.5">
                Keep the conversation going
              </p>
              <h2 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#141517]">
                Know someone who should see this?
              </h2>
              <p className="mt-1 text-[13px] text-[#141517]/80">
                Share our services, career opportunities or a potential collaboration.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {(
                  [
                    { key: 'facebook', label: 'Facebook' },
                    { key: 'linkedin', label: 'LinkedIn' },
                    { key: 'copy', label: 'Copy link' },
                    { key: 'native', label: 'Share' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleShareAction(item.key)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold text-[#141517] border border-[#141517]/35 hover:bg-[#141517] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
              {shareStatus && (
                <p role="status" className="text-[12px] font-medium text-[#141517]">
                  {shareStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
