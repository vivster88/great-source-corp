import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { COMPANY_CONTACT, INQUIRY_TOPIC_OPTIONS } from '../data/companyData';

interface ContactSectionProps {
  preselectedTopic: string;
  focusTrigger: number;
}

interface EmailDraft {
  subject: string;
  body: string;
  mailtoHref: string;
}

export function ContactSection({ preselectedTopic, focusTrigger }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      const match = INQUIRY_TOPIC_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedTopic.toLowerCase()
      );
      if (match) {
        setTopic(match);
      }
    }
  }, [preselectedTopic]);

  useEffect(() => {
    if (focusTrigger > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const handlePrepareEmail = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedCompany = company.trim();
    const trimmedEmail = workEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedCompany || !trimmedEmail || !trimmedMessage) {
      setErrorText('Please complete your full name, company, work email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorText('Please enter a valid work email address.');
      return;
    }

    setErrorText('');
    const subject = `${topic} — ${trimmedCompany}`;
    const body = [
      'Hello Greatsource Corporation Team,',
      '',
      trimmedMessage,
      '',
      `Name: ${trimmedName}`,
      `Company: ${trimmedCompany}`,
      `Work email: ${trimmedEmail}`,
    ].join('\n');

    const mailtoHref = `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ subject, body, mailtoHref });
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${COMPANY_CONTACT.email}\nSubject: ${draft.subject}\n\n${draft.body}`
      );
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white border-b border-[#E5E5E0]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Office Details */}
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-3">
              06. Let&apos;s start a conversation
            </p>
            <h2
              id="contact-heading"
              className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
            >
              Your next step
              <br />
              starts here.
            </h2>
            <p className="mt-4 text-[14px] lg:text-[15px] leading-[1.7] text-[#5E6268] max-w-sm">
              Tell us about your business and the collection support you&apos;re looking for.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-[11px] font-medium text-[#757980] tracking-wide">Email us</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150"
                  >
                    <span>{COMPANY_CONTACT.email}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium text-[#757980] tracking-wide">Call us</dt>
                <dd className="mt-1 font-mono-tabular text-[13px] text-[#141517] space-y-0.5">
                  <div>
                    <a
                      href="tel:+63288877478"
                      className="hover:text-[#5E6268] transition-colors"
                    >
                      {COMPANY_CONTACT.landline}
                    </a>
                  </div>
                  <div>
                    <a
                      href="tel:+639985968497"
                      className="hover:text-[#5E6268] transition-colors"
                    >
                      {COMPANY_CONTACT.mobile}
                    </a>
                  </div>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium text-[#757980] tracking-wide">
                  Visit our office
                </dt>
                <dd className="mt-1 text-[13px] leading-relaxed text-[#141517]">
                  {COMPANY_CONTACT.addressLine1}
                  <br />
                  {COMPANY_CONTACT.addressLine2}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Business Enquiry Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handlePrepareEmail} noValidate className="space-y-4">
              {errorText && (
                <p
                  role="alert"
                  className="text-[12px] font-medium text-[#8F1D2C] bg-[#F4F4F1] border border-[#8F1D2C]/25 px-4 py-2.5"
                >
                  {errorText}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                  >
                    Full name <span className="text-[#B48A00]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-[#F4F4F1] border border-[#E5E5E0] focus:bg-white focus:outline-none focus:border-[#141517]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                  >
                    Company <span className="text-[#B48A00]">*</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-[#F4F4F1] border border-[#E5E5E0] focus:bg-white focus:outline-none focus:border-[#141517]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                >
                  Work email <span className="text-[#B48A00]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-[#F4F4F1] border border-[#E5E5E0] focus:bg-white focus:outline-none focus:border-[#141517]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                >
                  How can we help?
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-[#F4F4F1] border border-[#E5E5E0] focus:bg-white focus:outline-none focus:border-[#141517]"
                >
                  {INQUIRY_TOPIC_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] font-semibold text-[#141517] mb-1.5"
                >
                  Your message <span className="text-[#B48A00]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us a little about your requirements..."
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#141517] bg-[#F4F4F1] border border-[#E5E5E0] focus:bg-white focus:outline-none focus:border-[#141517] resize-y"
                />
                <p className="mt-1.5 text-[11px] text-[#757980]">
                  For business enquiries. Please leave out personal account details.
                </p>
              </div>

              <button
                type="submit"
                className="w-full px-5 py-3.5 inline-flex items-center justify-between text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
              >
                <span>Prepare an email</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="text-[11px] text-[#757980]">
                Your email app will open so you can review and send your enquiry.
              </p>
            </form>

            {/* Prepared Enquiry Draft */}
            {draft && (
              <div className="mt-6 bg-[#F4F4F1] border border-[#DCDCD6] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E5E0]">
                  <p className="text-[12px] font-semibold text-[#141517]">
                    Enquiry draft ready · To: {COMPANY_CONTACT.email}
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
                <pre className="mt-2 text-[12px] leading-relaxed text-[#5E6268] whitespace-pre-wrap font-sans bg-white border border-[#E5E5E0] p-3.5">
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold text-[#141517] bg-white border border-[#DCDCD6] hover:border-[#141517] transition-colors cursor-pointer"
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
  );
}
