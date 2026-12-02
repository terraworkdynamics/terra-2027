'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ArrowChip from '@/components/ui/ArrowChip';
import ButtonContent from '@/components/ui/ButtonContent';
import { getLenis } from '@/lib/motion';

const NAV_BRAND_NAME = 'TerraDigitalize Dynamics';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const pathname = usePathname() ?? '';
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const updateHeader = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);
      // Slide away while reading down, return as soon as the visitor scrolls up.
      if (Math.abs(y - lastY) > 6) {
        setIsHidden(y > lastY && y > 160);
        lastY = y;
      }
    };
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
    getLenis()?.stop();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      getLenis()?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`nav-intro fixed left-0 right-0 top-0 z-50 border-b transition-[background,box-shadow,border-color,translate] duration-500 ease-[var(--ease-expo)] ${
        isHidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
      } ${
        isScrolled || mobileOpen
          ? 'border-[var(--line)] bg-[rgba(245,244,239,0.92)] shadow-[0_8px_30px_rgba(17,18,20,0.06)] backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="site-shell flex h-[4.75rem] items-center justify-between gap-5">
        <Link href="/" className="group/brand flex min-w-0 items-center gap-2.5">
          <Image
            src="/logo-mark.png"
            alt={NAV_BRAND_NAME}
            width={128}
            height={128}
            sizes="40px"
            className="h-10 w-10 shrink-0 object-contain"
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
                className={`group/nav relative py-2 text-[0.82rem] font-semibold transition-colors ${
                  active ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[var(--signal)] transition-transform duration-500 ease-[var(--ease-expo)] ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-primary-brand !min-h-[2.75rem]">
            <ButtonContent icon="up-right">Start a project</ButtonContent>
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={19} strokeWidth={1.75} aria-hidden /> : <Menu size={19} strokeWidth={1.75} aria-hidden />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          data-lenis-prevent
          className="h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-[var(--line)] bg-[var(--background)] lg:hidden"
        >
          <nav className="site-shell flex flex-col py-5" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between border-b border-[var(--line)] py-4 text-lg font-semibold text-[var(--ink)] motion-safe:animate-[nav-intro_.7s_var(--ease-expo)_both]"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
                <span className="icon-chip !h-9 !w-9" aria-hidden>
                  <ArrowChip direction="right" size={15} />
                </span>
              </Link>
            ))}
            <div className="mt-6 grid gap-3">
              <Link href="/contact" className="btn-primary-brand" onClick={() => setMobileOpen(false)}>
                <ButtonContent icon="up-right">Start a project</ButtonContent>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
