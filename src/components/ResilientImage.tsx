import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e7eaee] via-[#f4f5f6] to-[#f3ead2] text-[#596169] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-8 w-8 stroke-[1.25] text-[#d49b12]" aria-hidden="true" />
        <span className="mt-3 max-w-xs px-4 text-center text-xs font-medium tracking-wide">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
