'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default function RootGlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isReloading, setIsReloading] = useState(false);

  useEffect(() => {
    console.error('[ZENVITRA GLOBAL ROOT ERROR]', error);
  }, [error]);

  const handleReload = () => {
    setIsReloading(true);
    try {
      reset();
    } catch {
      window.location.reload();
    }
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>ZENVITRA — Transmission Interrupted</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem('zenvitra-theme');var r=(p==='light'||p==='dark')?p:(p==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):'dark');document.documentElement.classList.add(r);document.documentElement.setAttribute('data-theme',r);}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-bg,#080D19)] text-[var(--color-text-primary,#F4F2ED)] flex flex-col justify-center font-sans antialiased m-0 p-6">
        <main className="max-w-xl w-full mx-auto space-y-6 border-l-2 border-[#4169E1] pl-8">
          <div className="inline-flex items-center gap-2 text-rose-500 font-mono text-[11px] uppercase tracking-[0.2em]">
            <AlertTriangle className="w-4 h-4" />
            <span>Root Boundary Intercept</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            This page couldn&apos;t load.
          </h1>

          <p className="text-sm opacity-75 leading-relaxed">
            An unforeseen anomaly occurred at the application root. Reload to re-initialize, or return to the homepage.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleReload}
              disabled={isReloading}
              className="px-6 py-3 bg-[#4169E1] text-[#F4F2ED] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <RotateCcw className={`w-4 h-4 ${isReloading ? 'animate-spin' : ''}`} />
              <span>{isReloading ? 'Reloading...' : 'Reload Page'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                window.location.href = '/';
              }}
              className="px-6 py-3 border border-current/25 font-mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </button>
          </div>

          {error?.digest && (
            <p className="pt-4 font-mono text-[11px] opacity-60">
              Digest #{error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
