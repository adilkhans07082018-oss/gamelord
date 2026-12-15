'use client';

import { useState, useEffect } from 'react';
import { Download, ShieldCheck } from 'lucide-react';
import AdBanner from '@/components/AdBanner';

export default function CountdownRedirect({
  targetUrl,
  gameTitle,
  adId,
}: {
  targetUrl: string;
  gameTitle: string;
  adId: string;
}) {
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div className="flex flex-col items-center justify-center bg-white dark:bg-[#151515] rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 max-w-4xl w-full mx-auto text-center overflow-hidden">
      {/* Header */}
      <div className="w-full bg-blue-600 p-6 text-white">
        <ShieldCheck className="w-12 h-12 mx-auto mb-2 opacity-90" />
        <h1 className="text-xl md:text-2xl font-black uppercase tracking-wide">
          Secure Download Link
        </h1>
        <p className="text-blue-100 mt-2 font-medium">{gameTitle}</p>
      </div>

      <div className="p-8 w-full flex flex-col items-center">
        {/* Top Mainstream 300x250 Ad Space (mounts first so it loads first) */}
        <AdBanner
          adsterraId={adId}
          width={300}
          height={250}
          className="mt-0 mb-8"
          showBlockedNotice
        />

        {/* Countdown / Download Button */}
        <div className="my-4 min-h-[120px] flex items-center justify-center">
          {timeLeft > 0 ? (
            <div className="flex flex-col items-center transform transition-all">
              <div className="text-7xl font-black text-blue-600 dark:text-blue-500 mb-2 drop-shadow-sm">
                {timeLeft}
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-sm">
                Seconds Remaining
              </p>
              <p className="text-xs text-gray-400 mt-4 max-w-xs">
                Please wait while we verify your download link and connect to the secure server.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <a
                href={targetUrl}
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all transform hover:scale-105 shadow-xl shadow-green-600/20 animate-bounce"
              >
                <Download className="w-7 h-7" />
                Download Now
              </a>
              <a
                href="https://asiafilm.org/4/8efac017dae2ccfc8760291f72853d61"
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Mirror slow? Try Sponsored Direct Server →
              </a>
            </div>
          )}
        </div>

        {/* Bottom Mainstream 728x90 Banner below Download Button */}
        <AdBanner
          adsterraId="29da248d0d73c1ca465632b43d8e6e90"
          width={728}
          height={90}
          className="mt-8 mb-0"
        />
      </div>
    </div>
  );
}
