'use client';

import { useEffect, useRef, useState } from 'react';

const NATIVE_KEY =
  process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_KEY || '26bdc8eaf0201a88d623ce0085c987ad';

export default function NativeAdBanner({ className = '' }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const injectedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || injectedRef.current) return;
    injectedRef.current = true;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('fetchpriority', 'high');
    script.src = `https://bellnewyork.org/21/${NATIVE_KEY}`;
    script.onerror = () => setHidden(true);

    wrapper.appendChild(script);
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={wrapperRef}
      className={`w-full my-8 p-4 bg-white dark:bg-[#141414] rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm ${className}`}
    >
      <div className="text-[10px] uppercase tracking-widest text-gray-400 text-center mb-3">
        Sponsored Recommendations
      </div>
      <div id={`container-${NATIVE_KEY}`} className="w-full min-h-[120px]" />
    </div>
  );
}
