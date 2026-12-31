import { useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, Scale } from 'lucide-react';
import { MEASURED_PROCESS_STEPS, SERVICE_TABS } from '../data/companyData';

interface ServicesAndProcessSectionProps {
  onSelectInquiryTopic: (topic: string) => void;
}

export function ServicesAndProcessSection({
  onSelectInquiryTopic,
}: ServicesAndProcessSectionProps) {
  const [activeTabId, setActiveTabId] = useState<'amicable' | 'legal'>('amicable');
  const activeService = SERVICE_TABS.find((t) => t.id === activeTabId) ?? SERVICE_TABS[0];

  return (
    <>
      {/* 02. Our Services */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="bg-[#F4F4F1] border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                02. Our services
              </p>
              <h2
                id="services-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                The right approach
                <br />
                to moving forward.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] leading-relaxed text-[#5E6268] max-w-xs lg:ml-auto">
                Collection support built around the needs of your business and your accounts.
              </p>
            </div>
          </div>

          {/* 2-Column Signature Gold/Neutral Service Tabs */}
          <div
            role="tablist"
            aria-label="Collection service options"
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 border border-[#E5E5E0]"
          >
            {SERVICE_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`service-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#141517] ${
                    isSelected
                      ? 'bg-[#F2C900] text-[#141517]'
                      : 'bg-white text-[#5E6268] hover:text-[#141517] hover:bg-[#FAF9F5]'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-[11px] font-medium opacity-75">
                      {tab.number}
                    </span>
                    <span className="text-[14px] font-semibold">{tab.tabLabel}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {/* Active Service Details Panel */}
          <div
            role="tabpanel"
            id={`service-panel-${activeService.id}`}
            aria-labelledby={`service-tab-${activeService.id}`}
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2"
          >
            <div className="lg:col-span-5 flex items-start gap-3.5">
              {activeService.id === 'amicable' ? (
                <ArrowLeftRight
                  className="w-5 h-5 text-[#141517] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              ) : (
                <Scale
                  className="w-5 h-5 text-[#141517] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              )}
              <h3 className="text-lg lg:text-[20px] font-medium leading-snug text-[#141517] max-w-xs">
                {activeService.leadStatement}
              </h3>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[14px] lg:text-[15px] leading-[1.72] text-[#5E6268]">
                {activeService.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[13px] text-[#141517]">
                {activeService.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#8E9299] select-none">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectInquiryTopic(activeService.inquiryOption)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-4"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. A Measured Process */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="bg-white border-b border-[#E5E5E0]"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-[11px] font-medium text-[#757980] tracking-wide mb-3">
                03. A measured process
              </p>
              <h2
                id="process-heading"
                className="text-3xl lg:text-[38px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#141517]"
              >
                Clarity at every step.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] leading-relaxed text-[#5E6268] max-w-xs lg:ml-auto">
                A careful recovery approach, guided by the circumstances of each account.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MEASURED_PROCESS_STEPS.map((step) => (
              <div key={step.number} className="pt-5 border-t border-[#E5E5E0]">
                <p className="font-mono-tabular text-[12px] font-medium text-[#8E9299] mb-4">
                  {step.number}
                </p>
                <h3 className="text-[16px] font-semibold text-[#141517] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.68] text-[#5E6268]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment — Dark Charcoal Authority Band */}
      <section
        aria-labelledby="commitment-heading"
        className="relative overflow-hidden bg-[#141517] text-white"
      >
        {/* Subtle decorative architectural gold arc in bottom-right corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -bottom-36 w-[360px] h-[360px] rounded-full border-[28px] border-[#F2C900]/12"
        />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold text-[#F2C900] tracking-wide mb-4">
              Our commitment
            </p>
            <h2
              id="commitment-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-white"
            >
              Your business deserves
              <br />a partner you can <span className="text-[#F2C900]">trust.</span>
            </h2>
            <p className="mt-5 text-[14px] lg:text-[15px] leading-[1.7] text-[#B4B7BC] max-w-md">
              A professional team. A respectful conversation.
              <br />A considered approach to recovery.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectInquiryTopic('General business enquiry')}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C900] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141517]"
              >
                <span>Let&apos;s discuss your requirements</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
