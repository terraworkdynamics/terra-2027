import Link from 'next/link';
import Image from 'next/image';

const productLinks = [
  { href: '/products/harvest-ai', label: 'HarvestAI' },
  { href: '/products/interview-ai', label: 'InterviewAI' },
  { href: '/products/clinic-ai', label: 'ClinicAI' },
  { href: '/products/news-ai', label: 'NewsAI' },
];

const serviceLinks = [
  { href: '/services/ai-development', label: 'AI development' },
  { href: '/services/custom-software-development', label: 'Custom software' },
  { href: '/services/web-development', label: 'Web development' },
  { href: '/services/mobile-app-development', label: 'Mobile apps' },
  { href: '/services/seo-geo', label: 'SEO & GEO' },
];

const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/case-studies', label: 'Work' },
  { href: '/blog', label: 'Insights' },
  { href: '/careers', label: 'Careers' },
];

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/terradigitalize-dynamics/', icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
  { name: 'Instagram', href: 'https://www.instagram.com/terradigitalize_dynamics?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', icon: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5A3.95 3.95 0 0 0 7.75 20.2h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zm5.4-2.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z' },
  { name: 'WhatsApp', href: 'https://wa.me/919148766045', icon: 'M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.32-1.66a11.9 11.9 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.38zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.66-.24-.37a9.86 9.86 0 0 1-1.52-5.27C2.15 6.5 6.67 2 12.07 2c2.64 0 5.12 1.03 6.99 2.9a9.81 9.81 0 0 1 2.89 6.99c0 5.4-4.52 9.91-9.88 9.91zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.43-1.5-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.91-2.22-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.52.07-.79.37s-1.03 1.01-1.03 2.46 1.05 2.86 1.2 3.06c.15.2 2.07 3.16 5.02 4.43.7.3 1.25.48 1.67.62.7.22 1.33.19 1.83.11.56-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--graphite)] text-white">
      <div className="site-shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="TerraDigitalize Dynamics logo"
                width={48}
                height={48}
                className="h-9 w-9 object-contain"
              />
              <span className="text-base font-bold tracking-[-0.025em]">TerraDigitalize Dynamics</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--graphite-muted)]">
              AI development and custom software company in Bengaluru. We build production AI products,
              business platforms, websites, and mobile experiences.
            </p>

            <div className="mt-6 space-y-1.5 text-sm text-[var(--graphite-muted)]">
              <a href="tel:+919148766045" className="block transition-colors hover:text-white">
                +91 9148766045
              </a>
              <a
                href="mailto:contact@terradigitalizedynamics.com"
                className="block break-words transition-colors hover:text-white"
              >
                contact@terradigitalizedynamics.com
              </a>
              <p>Bengaluru, Karnataka, India</p>
            </div>

            <div className="mt-6 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="text-[var(--graphite-muted)] transition-colors hover:text-white"
                  aria-label={s.name}
                  rel="noreferrer"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white">Products</h3>
              <ul className="mt-3 space-y-2">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[var(--graphite-muted)] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white">Services</h3>
              <ul className="mt-3 space-y-2">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[var(--graphite-muted)] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white">Company</h3>
              <ul className="mt-3 space-y-2">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[var(--graphite-muted)] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--graphite-muted)]">
            © {new Date().getFullYear()} TerraDigitalize Dynamics. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5 text-xs text-[var(--graphite-muted)]">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
