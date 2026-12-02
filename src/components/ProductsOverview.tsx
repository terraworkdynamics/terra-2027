import Link from 'next/link';
import { products } from '@/lib/products';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';
import ArrowChip from '@/components/ui/ArrowChip';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';

export default function ProductsOverview() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[rgba(220,61,50,.1)] blur-3xl" />
        <div className="site-shell grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
          <div>
            <p className="kicker">TerraDigitalize products</p>
            <MaskText as="h1" className="display-title text-balance mt-6" text="Focused AI products for work that deserves better tools." />
          </div>
          <div>
            <p className="text-lg leading-8 text-[var(--muted)]">
              Four production systems across agriculture, hiring, healthcare, and media.
              Each remains in limited-access stealth while we validate real operating workflows.
            </p>
            <Link href="/book-a-demo" className="btn-primary-brand mt-7"><ButtonContent icon="up-right">Request product access</ButtonContent></Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)] bg-white">
        <RevealGroup className="site-shell grid gap-5 md:grid-cols-2">
          {products.map((product, index) => (
            <RevealItem key={product.slug} className="h-full"><Link
              href={`/products/${product.slug}`}
              key={product.slug}
              className="card-lift group block h-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--background)]"
            >
              <div className="tech-surface m-3 rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[var(--ice)]">{product.category}</span>
                  <span className="font-mono text-[0.6rem] text-emerald-300">● PRODUCTION</span>
                </div>
                <div className="mt-14 grid grid-cols-3 gap-2">
                  {product.highlights.slice(0, 3).map((item, itemIndex) => (
                    <div key={item} className="rounded-lg border border-white/10 bg-white/[.035] p-3">
                      <p className="font-mono text-[0.58rem] text-[var(--graphite-muted)]">SIGNAL 0{itemIndex + 1}</p>
                      <div className="mt-4 h-1.5 rounded-full bg-white/10">
                        <div className="h-full origin-left rounded-full bg-[var(--ice)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-110" style={{ width: `${54 + itemIndex * 17}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 pt-4 sm:p-8 sm:pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[var(--ink)]">{product.name}</h2>
                  </div>
                  <span className="icon-chip !h-9 !w-9"><ArrowChip direction="right" size={15} /></span>
                </div>
                <p className="mt-3 font-semibold text-[var(--ink-soft)]">{product.tagline}</p>
                <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--muted)]">{product.description}</p>
              </div>
            </Link></RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
