import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Droplets, Zap, Star, Award, Leaf, ChevronDown, Quote, Instagram, Plus } from 'lucide-react';
import { products } from '../data/products';

/* ── PARTICLES ── */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: `${2 + Math.random() * 4}px`,
  delay: `${Math.random() * 5}s`,
  dur: `${5 + Math.random() * 6}s`,
}));

/* ── TESTIMONIALS ── */
const testimonials = [
  {
    name: 'Riya Sharma',
    role: 'Fashion Influencer',
    quote: 'TANGANIYAA T-03 is my signature scent now. Every event, every shoot — I never step out without it. The sillage is absolutely cinematic.',
    image: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Arjun Malhotra',
    role: 'Film Director',
    quote: 'As someone who lives in the world of cinema, fragrance sets the tone. T-05 Royal is everything — deep, confident, unforgettable. Exactly what I need on set.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Priya Kapoor',
    role: 'Celebrity Stylist',
    quote: 'I recommend TANGANIYAA to all my clients. The oil concentration is unmatched at this price. T-06 Signature is pure luxury — and it lasts all day.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

/* ── FAQ ── */
const faqs = [
  { q: 'How long does TANGANIYAA last?', a: 'Our fragrances are crafted with a high concentration of premium oils. Expect a lasting performance of 8–12 hours, with the base notes lingering well beyond that.' },
  { q: 'Is TANGANIYAA unisex?', a: 'Most of our collection is designed to transcend traditional gender categories. Each scent is crafted for confidence and personality — wear what resonates with you.' },
  { q: 'How should I apply the perfume?', a: 'Apply to pulse points — wrists, neck, behind the ears, and inner elbows. Do not rub after application. Let the warmth of your skin activate the fragrance naturally.' },
  { q: 'Is TANGANIYAA alcohol-free?', a: 'Our formulations contain a proprietary blend of carrier oils and alcohol-based concentrates. We offer attar (oil-based) variants in 8ml for those preferring alcohol-free options.' },
];

/* ── USE INTERSECTION OBSERVER ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ── SECTION WRAPPER ── */
function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main>
      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Luxury perfume background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.8)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(18,175,197,0.5) 0%, rgba(18,175,197,0.35) 50%, rgba(18,175,197,0.58) 100%)',
            }}
          />
          {/* Gold gradient overlay bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-40"
            style={{ background: 'linear-gradient(to top, var(--brand-bg), transparent)' }}
          />
        </div>

        {/* Particles */}
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="animate-fade-in-up">
            <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-6 block">
              <span className="gold-line" style={{ width: 30, height: 1, background: '#6B4F0D', display: 'inline-block', verticalAlign: 'middle', marginRight: 10 }} />
              Bollywood's Choice
              <span className="gold-line" style={{ width: 30, height: 1, background: '#6B4F0D', display: 'inline-block', verticalAlign: 'middle', marginLeft: 10 }} />
            </span>
          </div>

          <h1
            className="animate-fade-in-up delay-200 font-serif text-glow mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2.8rem, 8vw, 7rem)',
              lineHeight: 1.1,
              fontWeight: 800,
              opacity: 0,
            }}
          >
            <span className="text-white">TANGANIYAA</span>
          </h1>

          <p
            className="animate-fade-in-up delay-300 font-cormorant italic text-gold mb-6"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.1rem, 3vw, 1.8rem)',
              opacity: 0,
            }}
          >
            The Scent of Stardom
          </p>

          <p
            className="animate-fade-in-up delay-400 text-white/70 max-w-2xl mx-auto mb-3"
            style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1rem)', lineHeight: 1.9, opacity: 0 }}
          >
            A Premium Golden Perfume collection crafted with rare oils, designed for those who live with presence, power, and elegance.
          </p>

          <p
            className="animate-fade-in-up delay-500 text-gold text-sm tracking-widest uppercase mb-12 font-medium"
            style={{ opacity: 0 }}
          >
            Bollywood's Choice. Your Signature.
          </p>

          <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row gap-4 justify-center" style={{ opacity: 0 }}>
            <Link to="/shop" className="btn-gold pulse-gold">
              Shop Now
            </Link>
            <Link to="/shop" className="btn-outline">
              Explore Collection
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-800" style={{ opacity: 0 }}>
          <span className="text-[9px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
          <ChevronDown size={16} className="text-gold animate-bounce" />
        </div>
      </section>

      {/* ══════════════════════════════════════
          BRAND HIGHLIGHT STRIP
      ══════════════════════════════════════ */}
      <section style={{ background: 'var(--brand-bg)', borderTop: '1px solid rgba(107,79,13,0.25)', borderBottom: '1px solid rgba(107,79,13,0.25)' }}>
        <Section>
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Award size={24} className="text-gold" />, title: 'Premium Golden Formulation', sub: 'Pure liquid gold in every bottle' },
                { icon: <Droplets size={24} className="text-gold" />, title: 'Crafted with 8 Luxury Oils', sub: 'Rare oils from across the world' },
                { icon: <Zap size={24} className="text-gold" />, title: 'Long-Lasting Performance', sub: '8–12 hours of enchanting wear' },
                { icon: <Star size={24} className="text-gold" />, title: 'Inspired by Bollywood', sub: "Cinema's most glamorous lifestyle" },
              ].map((item, i) => (
                <div key={i} className="group flex flex-col items-center text-center gap-4 p-4">
                  <div className="icon-circle">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold tracking-wide mb-1">{item.title}</p>
                    <p className="text-white/40 text-[11px]">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </section>

      {/* ══════════════════════════════════════
          ABOUT PREVIEW
      ══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Section>
              <div>
                <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">Our Story</span>
                <h2
                  className="font-serif text-white mb-6"
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15, fontWeight: 700 }}
                >
                  More Than a<br />
                  <span className="text-gold-gradient">Fragrance</span>
                </h2>
                <div className="divider-gold mb-8" style={{ marginLeft: 0 }} />
                <p
                  className="text-white/60 leading-relaxed mb-6"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontStyle: 'italic' }}
                >
                  "TANGANIYAA is more than a fragrance — it's an identity. Born from the world of cinema and luxury, our perfumes are designed to leave a lasting impression wherever you go."
                </p>
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                  Each bottle encapsulates hours of meticulous craftsmanship, rare ingredients sourced globally, and the relentless pursuit of olfactory perfection. When you wear TANGANIYAA, you carry a piece of cinematic history.
                </p>
                <Link to="/about" className="btn-outline">
                  Our Full Story
                </Link>
              </div>
            </Section>
            <Section>
              <div className="relative">
                <div
                  className="relative overflow-hidden"
                  style={{ borderRadius: 2, border: '1px solid rgba(107,79,13,0.32)' }}
                >
                  <img
                    src="https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="TANGANIYAA luxury perfume"
                    className="w-full object-cover"
                    style={{ height: '520px', filter: 'brightness(1)' }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(135deg, transparent 60%, rgba(107,79,13,0.25) 100%)' }}
                  />
                </div>
                {/* Floating badge */}
                <div
                  className="absolute -bottom-6 -left-6 glass p-6 text-center"
                  style={{ border: '1px solid rgba(107,79,13,0.42)' }}
                >
                  <p className="text-gold font-serif text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>8</p>
                  <p className="text-white/60 text-[10px] tracking-wider uppercase mt-1">Luxury Oils</p>
                </div>
                <div
                  className="absolute -top-6 -right-6 glass p-6 text-center"
                  style={{ border: '1px solid rgba(107,79,13,0.42)' }}
                >
                  <p className="text-gold font-serif text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>6</p>
                  <p className="text-white/60 text-[10px] tracking-wider uppercase mt-1">Signatures</p>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          COLLECTION PREVIEW
      ══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Section>
            <div className="text-center mb-16">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">The Collection</span>
              <h2
                className="font-serif text-white mb-5"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
              >
                Find Your <span className="text-gold-gradient">Signature</span>
              </h2>
              <div className="divider-gold mb-5" />
              <p className="text-white/50 text-sm max-w-xl mx-auto">
                Six distinct compositions. One collection. Infinite possibilities. Each bottle is a story waiting to be lived.
              </p>
            </div>
          </Section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Section key={p.id}>
                <Link to={`/product/${p.id}`} className="product-card block group cursor-pointer">
                  <div className="relative overflow-hidden" style={{ height: 300 }}>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="product-img w-full h-full object-cover"
                      style={{ filter: 'brightness(1)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(18,175,197,0.5) 0%, transparent 50%)' }}
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-[9px] tracking-[0.3em] uppercase px-3 py-1.5"
                        style={{ background: 'rgba(107,79,13,0.25)', border: '1px solid rgba(107,79,13,0.55)', color: '#6B4F0D' }}
                      >
                        {p.id}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3
                          className="text-white font-serif text-lg font-semibold"
                          style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                          {p.name}
                        </h3>
                        <p className="text-gold text-[11px] tracking-widest uppercase mt-0.5">{p.tagline}</p>
                      </div>
                      <Plus
                        size={18}
                        className="text-gold/40 group-hover:text-gold group-hover:rotate-90 transition-all duration-400 mt-1 flex-shrink-0"
                      />
                    </div>
                    <p className="text-white/40 text-xs italic mt-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem' }}>
                      {p.mood}
                    </p>
                    <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(107,79,13,0.18)' }}>
                      <p className="text-gold text-xs tracking-wider">
                        From ₹{p.sizes[0].price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Link>
              </Section>
            ))}
          </div>

          <Section>
            <div className="text-center mt-16">
              <p
                className="text-white/60 font-cormorant italic text-xl mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Find your identity in a bottle
              </p>
              <Link to="/shop" className="btn-gold">
                View Full Collection
              </Link>
            </div>
          </Section>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY CHOOSE
      ══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Section>
            <div className="text-center mb-16">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">Why TANGANIYAA</span>
              <h2
                className="font-serif text-white mb-5"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
              >
                The Art of <span className="text-gold-gradient">Distinction</span>
              </h2>
              <div className="divider-gold" />
            </div>
          </Section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: <Droplets size={22} className="text-gold" />,
                title: 'High Oil Concentration',
                desc: 'Our formulas feature a higher oil-to-alcohol ratio than most commercial perfumes, delivering superior longevity and projection that lasts all day.',
              },
              {
                icon: <Leaf size={22} className="text-gold" />,
                title: 'Premium Ingredients',
                desc: 'Each fragrance is built on a foundation of globally sourced premium materials — rose absolutes, aged oud, Italian bergamot, and more.',
              },
              {
                icon: <Star size={22} className="text-gold" />,
                title: 'Luxury Lifestyle Design',
                desc: 'TANGANIYAA bottles are designed to be displayed, admired, and gifted. A statement piece for the modern luxury enthusiast.',
              },
              {
                icon: <Sparkles size={22} className="text-gold" />,
                title: 'Entertainment Industry Roots',
                desc: 'Born backstage and on set, our fragrances are tested under the most demanding conditions — studio lights, long shoots, red carpet appearances.',
              },
            ].map((item, i) => (
              <Section key={i}>
                <div className="glass group p-8 flex gap-6 items-start transition-all duration-400 hover:border-gold/90">
                  <div className="icon-circle flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-white font-semibold text-sm tracking-wide mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Section>
            <div className="text-center mb-16">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">Social Proof</span>
              <h2
                className="font-serif text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700 }}
              >
                Loved by artists,<br />
                <span className="text-gold-gradient">chosen by performers.</span>
              </h2>
              <div className="divider-gold" />
            </div>
          </Section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Section key={i}>
                <div className="testimonial-card p-8 relative">
                  <Quote size={36} className="text-gold/20 mb-4" />
                  <p
                    className="text-white/70 leading-relaxed mb-6 italic"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem' }}
                  >
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-4" style={{ borderTop: '1px solid rgba(107,79,13,0.25)', paddingTop: 20 }}>
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 object-cover rounded-full"
                      style={{ border: '2px solid rgba(107,79,13,0.55)' }}
                    />
                    <div>
                      <p className="text-white text-sm font-semibold">{t.name}</p>
                      <p className="text-gold text-[11px] tracking-wider">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-4">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={12} className="text-gold fill-gold" />
                    ))}
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          INSTAGRAM GRID
      ══════════════════════════════════════ */}
      <section style={{ background: 'var(--brand-bg)', padding: '80px 0' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Section>
            <div className="text-center mb-12">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">Follow the Story</span>
              <h2
                className="font-serif text-white mb-3"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 700 }}
              >
                <Instagram size={28} className="inline text-gold mr-3 mb-1" />
                @tanganiyaa_official
              </h2>
              <p className="text-white/40 text-xs tracking-wider">Luxury. Cinema. Fragrance.</p>
            </div>
          </Section>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              'https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/755992/pexels-photo-755992.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=400',
              'https://images.pexels.com/photos/1000445/pexels-photo-1000445.jpeg?auto=compress&cs=tinysrgb&w=400',
            ].map((src, i) => (
              <div key={i} className="insta-card cursor-pointer" style={{ height: 160 }}>
                <img src={src} alt={`Instagram post ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <Section>
            <div className="text-center mb-14">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">Questions & Answers</span>
              <h2
                className="font-serif text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700 }}
              >
                Everything You <span className="text-gold-gradient">Need to Know</span>
              </h2>
              <div className="divider-gold" />
            </div>
          </Section>
          <div className="space-y-0">
            {faqs.map((f, i) => (
              <Section key={i}>
                <div className="faq-item">
                  <button
                    className="w-full text-left py-6 px-2 flex items-center justify-between gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-white text-sm font-medium tracking-wide">{f.q}</span>
                    <span
                      className="text-gold flex-shrink-0 transition-transform duration-300"
                      style={{ transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)' }}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-400"
                    style={{ maxHeight: openFaq === i ? 200 : 0 }}
                  >
                    <p className="text-white/50 text-sm leading-relaxed pb-6 px-2">{f.a}</p>
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="CTA background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.5)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(18,175,197,0.62) 0%, rgba(18,175,197,0.34) 50%, rgba(18,175,197,0.62) 100%)' }}
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <Section>
            <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-6 block">Your Aura Awaits</span>
            <h2
              className="font-serif text-white text-glow mb-6"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Step Into Your<br />
              <span className="text-gold-gradient">Signature Aura</span>
            </h2>
            <p
              className="text-white/60 mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontStyle: 'italic' }}
            >
              "TANGANIYAA — Not Just a Perfume, A Presence."
            </p>
            <Link to="/shop" className="btn-gold text-sm pulse-gold">
              Shop the Collection Now
            </Link>
          </Section>
        </div>
      </section>
    </main>
  );
}
