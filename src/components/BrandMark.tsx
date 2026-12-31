interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="15" stroke="#141517" strokeWidth="1.75" />
        <ellipse cx="18" cy="18" rx="7.5" ry="15" stroke="#141517" strokeWidth="1.4" />
        <path d="M4 18H32" stroke="#141517" strokeWidth="1.4" />
        <path
          d="M7 11.5C11.5 14.2 24.5 14.2 29 11.5"
          stroke="#141517"
          strokeWidth="1.25"
        />
        <path
          d="M7 24.5C11.5 21.8 24.5 21.8 29 24.5"
          stroke="#141517"
          strokeWidth="1.25"
        />
        <path
          d="M5 24.5C12 19.5 21.5 15.5 32.5 14.5"
          stroke="#F2C900"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[13px] font-bold tracking-[0.06em] text-[#141517]">
          GREATSOURCE
        </span>
        <span className="mt-0.5 text-[8.5px] font-semibold tracking-[0.26em] text-white bg-[#141517] px-1.5 py-[2px] text-center">
          CORPORATION
        </span>
      </span>
    </span>
  );
}
