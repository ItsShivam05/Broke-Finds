import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  code: string;
  category: string;
  className?: string;
  imgClassName?: string;
}

export function ProductImage({
  src,
  alt,
  code,
  category,
  className = '',
  imgClassName = '',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden bg-image-bg ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-stone">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-linen bg-surface">
            <Package className="h-4 w-4 stroke-[1.5] text-sage" />
          </div>
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] font-medium text-ink">#{code}</p>
            <p className="text-[11px] text-stone">{category}</p>
          </div>
        </div>
      )}
    </div>
  );
}
