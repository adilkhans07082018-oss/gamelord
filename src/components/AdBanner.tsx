'use client';

import { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
  dataAdClient?: string;
  dataAdSlot?: string;
  adsterraId?: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function AdBanner({
  dataAdClient,
  dataAdSlot,
  adsterraId,
  width = 728,
  height = 90,
  className = '',
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  const resolvedAdsterraKey =
    (width === 300 ? process.env.NEXT_PUBLIC_ADSTERRA_DOWNLOAD_KEY : process.env.NEXT_PUBLIC_ADSTERRA_BANNER_KEY) ||
    adsterraId ||
    '';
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

    if (!isValidAdsterraKey) {
      setHidden(true);
      return;
    }

    if (adRef.current && !injectedRef.current) {
      injectedRef.current = true;

      const confScript = document.createElement('script');
      confScript.type = 'text/javascript';
      confScript.text = `atOptions = { 'key': '${resolvedAdsterraKey}', 'format': 'iframe', 'height': ${height}, 'width': ${width}, 'params': {} };`;

      const invokeScript = document.createElement('script');
      invokeScript.type = 'text/javascript';
      invokeScript.src = `https://bellnewyork.org/22/${resolvedAdsterraKey}`;
      invokeScript.setAttribute('data-cfasync', 'false');
      invokeScript.onerror = () => setHidden(true);

      adRef.current.appendChild(confScript);
      adRef.current.appendChild(invokeScript);
    }
  }, [dataAdClient, dataAdSlot, resolvedAdsterraKey, isValidAdsterraKey, width, height]);

  if (hidden) return null;

  return (
    <div
      className={`w-full flex justify-center items-center my-6 overflow-x-auto bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 p-2 relative ${className}`}
      style={{ minHeight: `${height + 16}px` }}
    >
      <span className="text-[10px] uppercase tracking-widest text-gray-400 absolute pointer-events-none">
        Advertisement
      </span>

      {adsterraId && (
        <div
          ref={adRef}
          className="z-10 relative flex justify-center items-center max-w-full"
          style={{ minWidth: `${Math.min(width, 300)}px`, minHeight: `${height}px` }}
        />
      )}

      {dataAdClient && dataAdSlot && (
        <ins
          className="adsbygoogle z-10 relative"
          style={{ display: 'block', width: '100%', minHeight: `${height}px` }}
          data-ad-client={dataAdClient}
          data-ad-slot={dataAdSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      )}
    </div>
  );
}
