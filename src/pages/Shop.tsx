import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';

const MOODS = ['All', 'Fresh', 'Bold', 'Intense', 'Smooth', 'Royal', 'Exclusive'];
const SORT_OPTIONS = ['Default', 'Price: Low to High', 'Price: High to Low'];

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sort, setSort] = useState('Default');
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filtered = products.filter((p) => {
    if (activeFilter === 'All') return true;
    return p.tagline.includes(activeFilter) || p.mood.includes(activeFilter);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'Price: Low to High') return a.sizes[0].price - b.sizes[0].price;
    if (sort === 'Price: High to Low') return b.sizes[0].price - a.sizes[0].price;
    return 0;
  });

  const handleAdd = (id: string) => {
    setAddedIds((prev) => new Set([...prev, id]));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 2000);
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Shop hero"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.4)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(18,175,197,0.34) 0%, rgba(18,175,197,0.72) 100%)' }} />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-4 block">The TANGANIYAA</span>
          <h1
            className="font-serif text-white text-glow mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 7vw, 6rem)', fontWeight: 800 }}
          >
            Full <span className="text-gold-gradient">Collection</span>
          </h1>
          <div className="divider-gold mb-5" />
          <p className="text-white/50 text-sm max-w-xl mx-auto">
            Six signature fragrances. Each a world of its own. Discover your identity.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: 'var(--brand-bg)', borderBottom: '1px solid rgba(107,79,13,0.2)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <SlidersHorizontal size={14} className="text-gold flex-shrink-0" />
            {MOODS.map((m) => (
              <button
                key={m}
                onClick={() => setActiveFilter(m)}
                className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all duration-300 ${
                  activeFilter === m
                    ? 'text-white'
                    : 'text-white/50 hover:text-gold'
                }`}
                style={{
                  background: activeFilter === m ? 'linear-gradient(135deg, #3F2F08, #6B4F0D)' : 'transparent',
                  border: activeFilter === m ? 'none' : '1px solid rgba(107,79,13,0.32)',
                }}
              >
                {m}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-[10px] tracking-wider uppercase text-white/60 px-4 py-2 border border-gold/20 focus:outline-none focus:border-gold/50 cursor-pointer"
            style={{ background: 'var(--brand-bg)' }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((p) => (
              <div key={p.id} className="product-card group">
                <Link to={`/product/${p.id}`} className="block">
                  <div className="relative overflow-hidden" style={{ height: 320 }}>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="product-img w-full h-full object-cover"
                      style={{ filter: 'brightness(1)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(18,175,197,0.5) 0%, transparent 55%)' }}
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-[9px] tracking-[0.3em] uppercase px-3 py-1.5"
                        style={{ background: 'rgba(107,79,13,0.25)', border: '1px solid rgba(107,79,13,0.55)', color: '#6B4F0D' }}
                      >
                        {p.id}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className="text-white/60 text-[10px] tracking-wider italic" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.9rem' }}>
                        {p.mood}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-6">
                  <Link to={`/product/${p.id}`}>
                    <h3 className="text-white font-serif text-xl font-semibold hover:text-gold transition-colors mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {p.name}
                    </h3>
                    <p className="text-gold text-[11px] tracking-widest uppercase mb-4">{p.tagline}</p>
                  </Link>
                  <div className="flex items-center justify-between" style={{ borderTop: '1px solid rgba(107,79,13,0.18)', paddingTop: 16 }}>
                    <div>
                      <p className="text-white/40 text-[10px] tracking-wider uppercase mb-0.5">Starting from</p>
                      <p className="text-gold font-semibold text-lg">₹{p.sizes[0].price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/product/${p.id}`}
                        className="btn-outline py-2.5 px-4 text-[10px]"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => handleAdd(p.id)}
                        className="btn-gold py-2.5 px-4 text-[10px] flex items-center gap-1.5"
                      >
                        <ShoppingBag size={12} />
                        {addedIds.has(p.id) ? 'Added!' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {sorted.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40 text-sm">No products found for this filter.</p>
              <button onClick={() => setActiveFilter('All')} className="btn-outline mt-6">
                View All
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Banner */}
      <section style={{ background: 'var(--brand-bg)', borderTop: '1px solid rgba(107,79,13,0.2)', borderBottom: '1px solid rgba(107,79,13,0.2)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-white/70 font-cormorant italic text-xl mb-1"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Need help choosing?
            </p>
            <p className="text-white/40 text-sm">Our fragrance experts are just a DM away.</p>
          </div>
          <a
            href="https://wa.me/919999999999?text=Hi%20TANGANIYAA!%20I%20need%20help%20choosing%20a%20fragrance."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Chat with Us
          </a>
        </div>
      </section>
    </main>
  );
}
