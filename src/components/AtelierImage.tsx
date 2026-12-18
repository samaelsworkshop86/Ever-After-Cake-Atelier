import { useState } from 'react';
import { Sparkles } from 'lucide-react';

const resolveSrc = (src: string) => src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;


interface AtelierImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function AtelierImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
}: AtelierImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F0] via-[#E8D7B9]/40 to-[#E8C8C8]/40 p-6 text-center text-[#282525] ${className}`}
      >
        <Sparkles className="mb-2 h-5 w-5 text-[#B76E79]" aria-hidden="true" />
        <p className="font-serif text-base font-medium leading-snug">
          {fallbackTitle || 'Ever After Cake Atelier'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={resolveSrc(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
