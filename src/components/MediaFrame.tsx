import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#F4F4F1] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center bg-[#141517] text-slate-200"
        >
          <Building2 className="w-8 h-8 text-[#F2C900] mb-3" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-base font-semibold text-white">Greatsource Corporation</p>
          <p className="text-xs text-slate-400 mt-1 max-w-xs">{alt}</p>
        </div>
      )}
      {caption && <figcaption className="sr-only">{caption}</figcaption>}
    </figure>
  );
}
