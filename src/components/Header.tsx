'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const NAV_BRAND_NAME = 'TerraDigitalize Dynamics';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/case-studies', label: 'Work' },
  { href: '/about', label: 'Company' },
  { href: '/blog', label: 'Insights' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname() ?? '';
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 8);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-[background,box-shadow,border-color] duration-300 ${
        isScrolled || mobileOpen
          ? 'border-[var(--line)] bg-[rgba(245,244,239,0.92)] shadow-[0_8px_30px_rgba(17,18,20,0.06)] backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="site-shell flex h-[4.75rem] items-center justify-between gap-5">
        <Link href="/" className="group/brand flex min-w-0 items-center gap-2.5">
          <Image
            src="/logo.png"
            alt={NAV_BRAND_NAME}
            width={360}
            height={98}
            sizes="40px"
            className="h-8 w-8 shrink-0 object-contain"
            priority
          />
          <span className="truncate text-sm font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[0.95rem]">
            TerraDigitalize <span className="hidden sm:inline">Dynamics</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[0.82rem] font-semibold transition-colors ${
                  active ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
                {active ? <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--signal)]" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/book-a-demo" className="text-[0.82rem] font-semibold text-[var(--ink)] hover:text-[var(--signal)]">
            Product demo
          </Link>
          <Link href="/contact" className="btn-primary-brand">
            Start a project <span aria-hidden>↗</span>
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-[var(--ink)] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-[var(--line)] bg-[var(--background)] lg:hidden"
        >
          <nav className="site-shell flex flex-col py-5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-[var(--line)] py-4 text-lg font-semibold text-[var(--ink)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href="/book-a-demo" className="btn-secondary-brand" onClick={() => setMobileOpen(false)}>
                Book product demo
              </Link>
              <Link href="/contact" className="btn-primary-brand" onClick={() => setMobileOpen(false)}>
                Start a project
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
