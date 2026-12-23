import { useEffect, useState } from 'react';
import { Church } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  objectPosition?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackTitle,
  loading = 'eager',
  objectPosition,
}: ResilientImageProps) {
  const [activeSrc, setActiveSrc] = useState<string | undefined>(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(src || fallbackSrc);
    setHasError(false);
  }, [src, fallbackSrc]);

  if (!activeSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F2EDE2] text-[#57534E] p-6 text-center ${containerClassName}`}
      >
        <Church className="w-8 h-8 text-[#162A4C]/60 mb-2" strokeWidth={1.5} aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-serif text-sm text-[#171614]/80 max-w-[20ch]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
          return;
        }
        setHasError(true);
      }}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
