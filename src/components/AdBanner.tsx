'use client';

import { useEffect, useRef, useState } from 'react';
import { enqueueAdInjection } from '@/lib/adQueue';

interface AdBannerProps {
  dataAdClient?: string;
  dataAdSlot?: string;
  adsterraId?: string;
  width?: number;
  height?: number;
  className?: string;
  showBlockedNotice?: boolean;
  onAdStatusChange?: (status: 'loading' | 'loaded' | 'blocked') => void;
}

export default function AdBanner({
  dataAdClient,
  dataAdSlot,
  adsterraId,
  width = 320,
  height = 50,
  className = '',
  showBlockedNotice = false,
  onAdStatusChange,
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);
  const [adState, setAdState] = useState<'loading' | 'loaded' | 'blocked'>('loading');

  useEffect(() => {
    onAdStatusChange?.(adState);
  }, [adState, onAdStatusChange]);

  const resolvedAdsterraKey = adsterraId || '';
  const isValidAdsterraKey = /^[a-f0-9]{32}$/i.test(resolvedAdsterraKey);

  useEffect(() => {
    if (dataAdClient && dataAdSlot && typeof window !== 'undefined') {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
        setAdState('loaded');
      } catch {
        setAdState('blocked');
      }
      return;
    }

    if (!isValidAdsterraKey) {
      setAdState('blocked');
      return;
    }

    const container = adRef.current;
    if (container && !injectedRef.current) {
      injectedRef.current = true;

      const observer = new MutationObserver(() => {
        if (container.querySelector('iframe, img, a')) {
          setAdState('loaded');
          observer.disconnect();
        }
      });
      observer.observe(container, { childList: true, subtree: true });

      enqueueAdInjection(
        () =>
          new Promise<void>((resolve) => {
            let settled = false;
            const done = () => {
              if (!settled) {
                settled = true;
                resolve();
              }
            };

            const fallbackTimer = setTimeout(done, 2500);

            const confScript = document.createElement('script');
            confScript.type = 'text/javascript';
            confScript.text = `atOptions = { 'key': '${resolvedAdsterraKey}', 'format': 'iframe', 'height': ${height}, 'width': ${width}, 'params': {} };`;

            const invokeScript = document.createElement('script');
            invokeScript.type = 'text/javascript';
            invokeScript.src = `https://bellnewyork.org/22/${resolvedAdsterraKey}`;
            invokeScript.setAttribute('data-cfasync', 'false');
            invokeScript.onload = () => {
              clearTimeout(fallbackTimer);
              setAdState('loaded');
              done();
            };
            invokeScript.onerror = () => {
              clearTimeout(fallbackTimer);
              observer.disconnect();
              setAdState('blocked');
              done();
            };

            container.appendChild(confScript);
            container.appendChild(invokeScript);
          })
      );

      return () => observer.disconnect();
    }
  }, [dataAdClient, dataAdSlot, resolvedAdsterraKey, isValidAdsterraKey, width, height]);

  if (adState === 'blocked' && !showBlockedNotice) return null;

  return (
    <div
      className={`w-full flex flex-col justify-center items-center my-6 overflow-x-auto bg-gray-100 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 p-2 relative ${className}`}
      style={{ minHeight: `${height + 16}px` }}
    >
      <span className="text-[10px] uppercase tracking-widest text-gray-400 pointer-events-none mb-1">
        Advertisement
      </span>

      {adState === 'blocked' && showBlockedNotice ? (
        <div className="w-[300px] py-6 px-4 flex flex-col items-center justify-center bg-gray-100 dark:bg-zinc-900 rounded border border-dashed border-gray-300 dark:border-white/10 text-center">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Ad blocked by a browser extension or adblocker.
          </p>
          <p className="text-[11px] text-gray-400 mt-1">
            Please disable adblockers on gamelord.site to support free downloads.
          </p>
        </div>
      ) : (
        adsterraId && (
          <div
            className="relative flex justify-center items-center max-w-full"
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            {adState === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200/70 dark:bg-zinc-800/70 rounded animate-pulse pointer-events-none">
                <span className="text-gray-400 text-[11px] font-semibold">Loading Ad...</span>
              </div>
            )}
            <div
              ref={adRef}
              className="z-10 relative flex justify-center items-center max-w-full"
              style={{ minWidth: `${width}px`, minHeight: `${height}px` }}
            />
          </div>
        )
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
