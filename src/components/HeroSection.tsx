import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_PILLARS, MEDIA_ASSETS } from '../data/companyData';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onDiscussNeeds: () => void;
}

export function HeroSection({ onDiscussNeeds }: HeroSectionProps) {
  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Crisp Editorial Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-[12px] font-medium text-[#5E6268] tracking-wide mb-5">
                Your collections partner
              </p>

              <h1
                id="hero-heading"
                className="text-[clamp(2.5rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#141517]"
              >
                Trusted recovery.
                <span className="block text-[#6B7077] mt-1">
                  Respectful relationships.
                </span>
              </h1>

              <p className="mt-6 text-[15px] leading-[1.68] text-[#5E6268] max-w-md">
                A professional approach to debt collection that keeps your business and its
                relationships in focus.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onDiscussNeeds}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  <span>Discuss your collection needs</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-2"
                >
                  <span>Explore our services</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Bottom Signature Line */}
            <div className="mt-10 pt-6 flex items-center gap-3.5">
              <span className="text-[13px] font-bold tracking-tight text-[#141517] pb-0.5 border-b-2 border-[#F2C900] shrink-0">
                GS
              </span>
              <p className="text-[12px] leading-snug text-[#5E6268]">
                Professional in our approach.
                <br />
                Thoughtful in every conversation.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Image with Signature Gold Caption Bar */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-full min-h-[360px] lg:min-h-[440px]">
              <MediaFrame
                src={MEDIA_ASSETS.heroOffice}
                alt="Modern bright corporate boardroom representing Greatsource Corporation's professional environment"
                caption="Greatsource Corporation — professional corporate advisory environment."
                className="w-full h-full aspect-[4/3] lg:aspect-auto lg:h-full"
              />

              {/* Bottom Gold Callout Strip */}
              <button
                type="button"
                onClick={onDiscussNeeds}
                className="absolute left-4 right-4 bottom-4 bg-[#F2C900] hover:bg-[#DFB800] text-[#141517] px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517]"
              >
                <span className="text-[13px] leading-snug font-medium">
                  Recovery with
                  <strong className="block font-bold">respect at its core.</strong>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Three-Pillar Horizontal Strip */}
      <div className="bg-[#F4F4F1] border-y border-[#E5E5E0]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-6 text-[13px] font-medium text-[#141517]">
          {HERO_PILLARS.map((pillar, index) => (
            <div
              key={pillar}
              className="flex items-center justify-between sm:justify-center gap-6 flex-1"
            >
              <span>{pillar}</span>
              {index < HERO_PILLARS.length - 1 && (
                <span aria-hidden="true" className="hidden sm:inline text-[#B8B8B0] font-normal">
                  /
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
