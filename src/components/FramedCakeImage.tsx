import { AtelierImage } from './AtelierImage';

const resolveSrc = (src: string) => src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;


interface FramedCakeImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  eager?: boolean;
  frameClassName?: string;
  imageClassName?: string;
  dropShadow?: boolean;
}

export function FramedCakeImage({
  src,
  alt,
  fallbackTitle,
  eager = false,
  frameClassName = 'aspect-[3/4] w-full rounded-lg',
  imageClassName = '',
  dropShadow = true,
}: FramedCakeImageProps) {
  return (
    <div className={`relative overflow-hidden bg-[#FAF7F0] ${frameClassName}`}>
      {/* Soft blurred, subtly ivory/dark-tinted backdrop matching Gallery stage */}
      <img
        src={resolveSrc(src)}
        alt=""
        aria-hidden="true"
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-80 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF7F0]/35 via-[#282525]/15 to-[#282525]/30"
      />

      {/* Sharp whole image proportionally fitted without cropping */}
      <AtelierImage
        src={resolveSrc(src)}
        alt={alt}
        eager={eager}
        fallbackTitle={fallbackTitle}
        className={`relative z-10 h-full w-full object-contain object-center ${
          dropShadow ? 'drop-shadow-[0_4px_14px_rgba(40,37,37,0.18)]' : ''
        } ${imageClassName}`}
      />
    </div>
  );
}
