'use client';

import { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
  dataAdClient?: string;
  dataAdSlot?: string;
  adsterraId?: string;
  className?: string;
}

export default function AdBanner({
  dataAdClient,
  dataAdSlot,
  adsterraId,
  className = '',
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  const resolvedAdsterraKey = process.env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY || adsterraId || '';
  const isValidAdsterraKey = /^[a-f0-9]{32}$/i.test(resolvedAdsterraKey);

  useEffect(() => {
    if (dataAdClient && dataAdSlot && typeof window !== 'undefined') {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch {
        setHidden(true);
      }
      return;
    }

    if (!adsterraId) {
      setHidden(true);
      return;
    }

    if (!isValidAdsterraKey) {
      setHidden(true);
      return;
    }

    if (adRef.current && !injectedRef.current) {
      injectedRef.current = true;
      (window as any).atOptions = {
        key: resolvedAdsterraKey,
        format: 'iframe',
        height: 90,
        width: 728,
        params: {},
      };

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = `https://www.highperformanceformat.com/${resolvedAdsterraKey}/invoke.js`;
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.onerror = () => setHidden(true);
      adRef.current.appendChild(script);
    }
  }, [dataAdClient, dataAdSlot, adsterraId, resolvedAdsterraKey, isValidAdsterraKey]);

  if (hidden) return null;

  return (
    <div
      className={`w-full flex justify-center items-center my-6 overflow-hidden bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 min-h-[90px] ${className}`}
    >
      <span className="text-xs text-gray-400 absolute pointer-events-none">Advertisement</span>

      {adsterraId && <div ref={adRef} className="z-10 relative flex justify-center" />}

      {dataAdClient && dataAdSlot && (
        <ins
          className="adsbygoogle z-10 relative"
          style={{ display: 'block', width: '100%', minHeight: '90px' }}
          data-ad-client={dataAdClient}
          data-ad-slot={dataAdSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      )}
    </div>
  );
}
