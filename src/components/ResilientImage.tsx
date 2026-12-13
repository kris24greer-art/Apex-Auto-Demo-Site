import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Apex Motorworks & Protection',
  darkSurface = true,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#111317] via-[#0B0C10] to-[#171920] text-[#D4D8E0]'
            : 'bg-gradient-to-br from-[#F4F5F7] via-[#FFFFFF] to-[#EAECEF] text-[#0B0C10]'
        } ${className}`}
      >
        <ShieldCheck className={`h-8 w-8 mb-2 ${darkSurface ? 'text-[#F0525E]' : 'text-[#B91C26]'}`} />
        <p className="text-sm font-medium">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
