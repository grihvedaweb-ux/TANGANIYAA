import { ReactNode } from 'react';

interface Props {
  title: string;
  subtitle: string;
  updated: string;
  children: ReactNode;
}

export default function PolicyLayout({ title, subtitle, updated, children }: Props) {
  return (
    <main style={{ background: 'var(--brand-bg)', minHeight: '100vh' }}>
      {/* Hero */}
      <section className="pt-36 pb-16 px-6 text-center" style={{ borderBottom: '1px solid rgba(107,79,13,0.2)' }}>
        <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-5 block">Legal</span>
        <h1
          className="font-serif text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 800 }}
        >
          {title}
        </h1>
        <div className="divider-gold mb-5" />
        <p className="text-white/40 text-sm mb-2">{subtitle}</p>
        <p className="text-white/30 text-[11px] tracking-wider">Last Updated: {updated}</p>
      </section>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-10">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2
        className="font-serif text-white text-xl font-semibold mb-4 flex items-center gap-3"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        <span className="text-gold text-sm">—</span>
        {title}
      </h2>
      <div className="text-white/55 text-sm leading-relaxed space-y-3 pl-5">
        {children}
      </div>
    </div>
  );
}
