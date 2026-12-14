'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { FALLBACK_IMAGE_DATA_URI } from '@/lib/image';

interface FallbackImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function FallbackImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  priority = false,
}: FallbackImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src || FALLBACK_IMAGE_DATA_URI);
  const [retryStage, setRetryStage] = useState(0); // 0 = cdn, 1 = raw, 2 = fallback, 3 = data-uri
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setCurrentSrc(src || FALLBACK_IMAGE_DATA_URI);
    setRetryStage(0);
  }, [src]);

  const handleError = useCallback(() => {
    if (retryStage >= 3) return;

    if (retryStage === 0 && currentSrc.includes('wsrv.nl')) {
      try {
        const parsed = new URL(currentSrc);
        const rawUrl = parsed.searchParams.get('url');
        if (rawUrl && rawUrl !== currentSrc) {
          setRetryStage(1);
          setCurrentSrc(rawUrl);
          return;
        }
      } catch {
        // Ignore malformed URL and advance to next fallback
      }
    }

    if (retryStage <= 1 && fallbackSrc && fallbackSrc !== currentSrc) {
      setRetryStage(2);
      setCurrentSrc(fallbackSrc);
      return;
    }

    setRetryStage(3);
    setCurrentSrc(FALLBACK_IMAGE_DATA_URI);
  }, [retryStage, currentSrc, fallbackSrc]);

  // Catch images that already failed during SSR before React hydrated
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      handleError();
    }
  }, [currentSrc, handleError]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-zinc-900">
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={handleError}
        className={className}
      />
    </div>
  );
}
