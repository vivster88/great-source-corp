import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-[#F4F4F1] text-[#5E6268]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E5E5E0]">
          <a
            href="#main"
            aria-label="Greatsource Corporation top"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141517] focus-visible:ring-offset-4"
          >
            <BrandMark compact />
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-[12px] font-medium text-[#5E6268]"
          >
            <a href="#track-record" className="hover:text-[#141517] transition-colors duration-150">
              Track record
            </a>
            <a href="#careers" className="hover:text-[#141517] transition-colors duration-150">
              Careers
            </a>
            <a href="#collaborate" className="hover:text-[#141517] transition-colors duration-150">
              Collaborate
            </a>
            <a href="#contact" className="hover:text-[#141517] transition-colors duration-150">
              Contact
            </a>
          </nav>

          <a
            href="#main"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#141517] hover:text-[#5E6268] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#757980]">
          <p>© 2026 Greatsource Corporation.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#141517] underline underline-offset-2 transition-colors duration-150 cursor-pointer"
            >
              Privacy notice
            </button>
            <span aria-hidden="true">·</span>
            <span>A collections partner you can trust.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
