import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] flex flex-col justify-between ultra-ui">
      <Navbar />

      <main className="flex-1 flex items-center px-6 sm:px-10 lg:px-16 pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-5">
            <span
              className="ultra-display font-bold text-[clamp(6rem,18vw,14rem)] leading-[0.82] text-[var(--color-bg-secondary)] select-none block"
              style={{ WebkitTextStroke: '1px var(--color-border-strong)' }}
            >
              404
            </span>
          </div>

          <div className="lg:col-span-7 space-y-6 border-l-2 border-[var(--color-accent)] pl-6 sm:pl-10">
            <span className="ultra-meta text-[11px] uppercase tracking-[0.26em] text-[var(--color-accent)] font-semibold block">
              Route Not Found
            </span>
            <h1 className="ultra-display font-bold text-4xl sm:text-6xl text-[var(--color-text-primary)] leading-[0.96]">
              Transmission{' '}
              <span className="ultra-editorial italic font-normal text-[var(--color-text-secondary)]">
                severed.
              </span>
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              The requested coordinate does not exist or has been relocated within the Zenvitra ecosystem.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/"
                className="px-7 py-3.5 bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[#F4F2ED] ultra-meta text-xs font-bold uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return Home</span>
              </Link>
              <Link
                href="/events"
                className="ultra-link ultra-meta text-xs uppercase tracking-[0.2em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                <span>Browse Experiences</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
