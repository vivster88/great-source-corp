import { ArrowUpRight } from 'lucide-react';
import { CLIENT_ORGANIZATIONS, RECOGNITION_AWARDS } from '../data/companyData';

interface AboutSectionProps {
  onDiscussRequirements: () => void;
}

export function AboutSection({ onDiscussRequirements }: AboutSectionProps) {
  return (
    <>
      {/* 01. The Greatsource Approach */}
      <section
        id="about"
        aria-labelledby="approach-heading"
        className="bg-white border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-4">
                01. The Greatsource Approach
              </p>
              <h2
                id="approach-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                Recovery matters.
                <br />
                So does how you get there.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-6">
              <h3 className="text-lg lg:text-[19px] font-medium leading-snug text-[#141517]">
                Behind every account is a business relationship worth handling with care.
              </h3>

              <div className="mt-5 space-y-4 text-[14px] lg:text-[15px] leading-[1.72] text-[#5E6268] max-w-xl">
                <p>
                  Greatsource Corporation provides collection and debt recovery services in the
                  Philippines. Our company&apos;s service philosophy brings a thoughtful, friendly
                  and courteous approach to sensitive account conversations.
                </p>
                <p>
                  We work with our clients&apos; interests in mind, pursuing recovery while
                  remaining sensitive to their image and customer relationships.
                </p>
              </div>

              <div className="mt-7">
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-4"
                >
                  <span>See how we approach recovery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Track Record: Selected Recognition & Client Experience */}
      <section
        id="track-record"
        aria-labelledby="track-record-heading"
        className="bg-[#F4F4F1] border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          {/* Top Heading Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-[#E5E5E0]">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                Our track record
              </p>
              <h2
                id="track-record-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                Experience you can see.
                <br />
                Recognition that matters.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] leading-relaxed text-[#5E6268] max-w-xs lg:ml-auto">
                Selected awards and client experience documented in our company profile.
              </p>
            </div>
          </div>

          {/* Selected Recognition Split */}
          <div className="py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-[#E5E5E0]">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                Selected recognition
              </p>
              <h3 className="text-xl lg:text-[22px] font-medium text-[#141517] leading-snug">
                A history of recognized service.
              </h3>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#5E6268] max-w-sm">
                Our company profile records recognition for collection performance and service
                across different client programs.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onDiscussRequirements}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-4"
                >
                  <span>Discuss your collection requirements</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E5E5E0]">
              {RECOGNITION_AWARDS.map((award) => (
                <div
                  key={`${award.year}-${award.organization}-${award.title}`}
                  className="py-5 first:pt-0 last:pb-0 flex items-start gap-5 sm:gap-7"
                >
                  <div className="w-16 shrink-0">
                    <span className="inline-block w-full text-center py-1 bg-[#F2C900] text-[#141517] font-mono-tabular text-[12px] font-semibold">
                      {award.year}
                    </span>
                    {award.period && (
                      <span className="block mt-1.5 text-[11px] text-[#757980] text-center leading-tight">
                        {award.period}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#757980] tracking-wide">
                      {award.organization}
                    </p>
                    <h4 className="mt-1 text-[15px] font-medium text-[#141517] leading-snug">
                      {award.title}
                    </h4>
                    {award.note && (
                      <p className="mt-1 text-[12px] text-[#757980]">{award.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Experience Grid */}
          <div className="pt-12 lg:pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-medium text-[#757980] tracking-wide mb-2.5">
                  Client experience
                </p>
                <h3 className="text-xl lg:text-2xl font-medium text-[#141517] leading-snug">
                  Established names.
                  <br />
                  Professional relationships.
                </h3>
              </div>
              <p className="text-[13px] text-[#5E6268] max-w-xs sm:text-right">
                Organizations listed in our company profile include:
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-[#E5E5E0] bg-white">
              {CLIENT_ORGANIZATIONS.map((org) => (
                <div
                  key={org}
                  className="py-7 px-4 border-r border-b border-[#E5E5E0] flex items-center justify-center text-center"
                >
                  <span className="text-[15px] font-semibold text-[#141517] tracking-tight">
                    {org}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[11px] leading-relaxed text-[#757980] max-w-3xl">
              Source: Greatsource Corporation company profile supplied for this presentation. Awards
              relate to the periods shown. Client names describe the portfolio listed in that
              profile and do not imply current engagements or endorsements.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
