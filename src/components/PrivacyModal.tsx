import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/companyData';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141517]/65"
    >
      <div className="bg-white border border-[#E5E5E0] w-full max-w-2xl max-h-[85vh] flex flex-col">
        <div className="px-6 py-5 border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium text-[#757980]">Governance &amp; Compliance</p>
            <h2
              id="privacy-modal-title"
              className="text-xl font-semibold text-[#141517] mt-0.5"
            >
              Privacy notice
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy notice"
            className="w-10 h-10 inline-flex items-center justify-center text-[#5E6268] hover:text-[#141517] hover:bg-[#F4F4F1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 overflow-y-auto space-y-5 text-[14px] leading-relaxed text-[#5E6268]">
          <p>
            Greatsource Corporation, with office at {COMPANY_CONTACT.fullAddress}, handles personal
            and business contact details in accordance with the Philippine Data Privacy Act of 2012
            (Republic Act No. 10173).
          </p>

          <div>
            <h3 className="text-[13px] font-semibold text-[#141517] mb-1">
              1. Enquiry and application drafts
            </h3>
            <p>
              The forms on this page prepare email drafts locally in your browser so you can review
              and send them using your preferred email client. This website does not upload or store
              your CV or personal account details.
            </p>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold text-[#141517] mb-1">
              2. Business enquiries only
            </h3>
            <p>
              Please do not include sensitive personal account numbers or financial details in
              general website enquiries. Information emailed directly to{' '}
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="text-[#141517] font-medium underline underline-offset-2"
              >
                {COMPANY_CONTACT.email}
              </a>{' '}
              is used strictly to respond to your request.
            </p>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold text-[#141517] mb-1">
              3. Contact for privacy questions
            </h3>
            <p>
              For data privacy enquiries, reach us at {COMPANY_CONTACT.email} or call{' '}
              {COMPANY_CONTACT.landline}.
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E5E5E0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-[13px] font-semibold text-[#141517] bg-[#F2C900] hover:bg-[#DFB800] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
