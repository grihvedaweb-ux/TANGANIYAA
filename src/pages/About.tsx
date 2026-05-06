import { Link } from 'react-router-dom';
import { Sparkles, Eye, Heart, Mic } from 'lucide-react';

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="About hero"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.5)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(18,175,197,0.42) 0%, rgba(18,175,197,0.68) 100%)' }} />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-5 block">Our Identity</span>
          <h1
            className="font-serif text-white text-glow mb-5"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 7vw, 6rem)', fontWeight: 800, lineHeight: 1.1 }}
          >
            The Story of<br />
            <span className="text-gold-gradient">TANGANIYAA</span>
          </h1>
          <div className="divider-gold mb-6" />
          <p
            className="text-white/60 max-w-2xl mx-auto"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1rem, 2vw, 1.2rem)', lineHeight: 1.9 }}
          >
            Born from cinematic dreams. Crafted with rare oils. Worn by those who leave a mark on every room they enter.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="TANGANIYAA story"
                  className="w-full object-cover"
                  style={{ height: 560, border: '1px solid rgba(107,79,13,0.32)', filter: 'brightness(1)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, transparent 50%, rgba(107,79,13,0.18) 100%)' }}
                />
              </div>
            </div>
            <div>
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-5 block flex items-center gap-3">
                <Sparkles size={14} className="text-gold" />
                Our Story
              </span>
              <h2
                className="font-serif text-white mb-6"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.2 }}
              >
                Where Cinema<br />Meets <span className="text-gold-gradient">Luxury</span>
              </h2>
              <div className="divider-gold mb-8" style={{ marginLeft: 0 }} />
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                TANGANIYAA was born on a film set in Mumbai. What began as a desire to create a scent worthy of the silver screen evolved into a mission — to democratize luxury fragrance for those who dare to live boldly.
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Our founder, an actor by craft and a dreamer by nature, noticed a gap: India's entertainment industry lacked a truly premium, indigenous fragrance house. One that understood the language of cinema — drama, emotion, grandeur.
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                TANGANIYAA was created to fill that gap. Today, our fragrances are worn on red carpets, on set, and by everyday luxury seekers who believe that every entrance deserves a signature scent.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[{ num: '6', label: 'Signature Scents' }, { num: '8', label: 'Rare Oils' }, { num: '12h', label: 'Average Longevity' }, { num: '5K+', label: 'Happy Customers' }].map((stat) => (
                  <div key={stat.label} className="glass p-5 text-center">
                    <p className="text-gold font-serif text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{stat.num}</p>
                    <p className="text-white/50 text-[11px] tracking-wider mt-1 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision + Philosophy */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="glass p-10">
              <div className="icon-circle mb-6">
                <Eye size={22} className="text-gold" />
              </div>
              <h3 className="font-serif text-white text-2xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Vision
              </h3>
              <div className="divider-gold mb-6" style={{ marginLeft: 0 }} />
              <p className="text-white/60 text-sm leading-relaxed">
                "To become a symbol of premium fragrance representing confidence, elegance, and individuality — a brand synonymous with the Bollywood spirit of excellence."
              </p>
              <p className="text-white/50 text-sm leading-relaxed mt-4">
                We envision TANGANIYAA as India's first true luxury fragrance house — celebrated globally, rooted locally, and inspired always by the magic of storytelling.
              </p>
            </div>
            <div className="glass p-10">
              <div className="icon-circle mb-6">
                <Heart size={22} className="text-gold" />
              </div>
              <h3 className="font-serif text-white text-2xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Philosophy
              </h3>
              <div className="divider-gold mb-6" style={{ marginLeft: 0 }} />
              <p className="text-white/60 text-sm leading-relaxed">
                Every TANGANIYAA fragrance is built on our proprietary 8-Oil Blend System — a carefully orchestrated harmony of top, heart, and base notes using only the finest raw materials.
              </p>
              <p className="text-white/50 text-sm leading-relaxed mt-4">
                We believe fragrance is energy — invisible yet powerful. Each of our 8 oils carries a distinct vibrational frequency that, when combined, creates an aura unique to the wearer.
              </p>
            </div>
          </div>

          {/* 8 Oil Blend */}
          <div className="text-center mb-12">
            <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">The Science of Luxury</span>
            <h2
              className="font-serif text-white mb-4"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700 }}
            >
              The <span className="text-gold-gradient">8-Oil Blend</span> Philosophy
            </h2>
            <div className="divider-gold mb-10" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Bergamot', 'Rose Absolute', 'Oud Wood', 'Sandalwood', 'Amber Resin', 'Saffron', 'Musk', 'Vetiver'].map((oil, i) => (
              <div
                key={i}
                className="p-5 text-center group cursor-default"
                style={{ background: 'var(--brand-bg)', border: '1px solid rgba(107,79,13,0.25)', transition: 'all 0.4s ease' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(107,79,13,0.65)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 40px rgba(107,79,13,0.18)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(107,79,13,0.25)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <p className="text-gold text-2xl font-serif font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <p className="text-white/70 text-xs tracking-wide">{oil}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Note */}
      <section className="section-pad relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1000445/pexels-photo-1000445.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Founder background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.4)' }}
          />
          <div className="absolute inset-0" style={{ background: 'rgba(18,175,197,0.42)' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <div className="icon-circle mx-auto mb-8">
            <Mic size={22} className="text-gold" />
          </div>
          <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-6 block">A Note from the Founder</span>
          <blockquote
            className="text-white/80 leading-relaxed mb-8"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', fontStyle: 'italic' }}
          >
            "As an actor, I believe presence matters before words. The moment you enter a space, you communicate — through your posture, your energy, your scent. TANGANIYAA was born from my desire to give every person the power of an unforgettable entrance. Not just the famous. Not just the wealthy. Everyone who dares to carry themselves with intention."
          </blockquote>
          <div className="divider-gold mb-5" />
          <p className="text-gold text-sm tracking-widest uppercase font-medium">The Founder, TANGANIYAA</p>
          <p className="text-white/40 text-xs mt-1">Actor · Entrepreneur · Fragrance Curator</p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="text-center px-6">
          <h2
            className="font-serif text-white mb-5"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700 }}
          >
            Ready to Find Your <span className="text-gold-gradient">Signature?</span>
          </h2>
          <p className="text-white/50 text-sm mb-8">Explore all six masterpieces in the TANGANIYAA collection.</p>
          <Link to="/shop" className="btn-gold">
            Shop the Collection
          </Link>
        </div>
      </section>
    </main>
  );
}
