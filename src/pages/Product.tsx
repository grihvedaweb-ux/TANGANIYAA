import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Award, Zap, Droplets, Star, ArrowLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(0);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <main className="pt-40 pb-20 text-center px-6" style={{ background: 'var(--brand-bg)', minHeight: '80vh' }}>
        <h1 className="text-white font-serif text-4xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Product Not Found
        </h1>
        <Link to="/shop" className="btn-gold">
          Back to Collection
        </Link>
      </main>
    );
  }

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main style={{ background: 'var(--brand-bg)' }}>
      {/* Breadcrumb */}
      <div className="pt-28 pb-4 px-6 max-w-7xl mx-auto lg:px-10">
        <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase">
          <Link to="/" className="text-white/30 hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={10} className="text-white/20" />
          <Link to="/shop" className="text-white/30 hover:text-gold transition-colors">Collection</Link>
          <ChevronRight size={10} className="text-white/20" />
          <span className="text-gold">{product.id}</span>
        </div>
      </div>

      {/* Main Product */}
      <section className="pb-20 px-6 max-w-7xl mx-auto lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div>
            <div
              className="relative overflow-hidden mb-4"
              style={{ height: 560, border: '1px solid rgba(107,79,13,0.32)' }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(1)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, transparent 60%, rgba(107,79,13,0.16) 100%)' }}
              />
              <div className="absolute top-5 left-5">
                <span
                  className="text-[10px] tracking-[0.35em] uppercase px-4 py-2"
                  style={{ background: 'rgba(18,175,197,0.42)', border: '1px solid rgba(107,79,13,0.65)', color: '#6B4F0D', backdropFilter: 'blur(10px)' }}
                >
                  {product.id}
                </span>
              </div>
            </div>
            {/* Thumbnail row (same image variants) */}
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className="relative overflow-hidden"
                  style={{
                    height: 80,
                    border: activeImg === idx ? '1px solid #6B4F0D' : '1px solid rgba(107,79,13,0.25)',
                  }}
                >
                  <img
                    src={product.image}
                    alt={`View ${idx + 1}`}
                    className="w-full h-full object-cover"
                    style={{ filter: `brightness(${activeImg === idx ? 1 : 0.6})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white/40 hover:text-gold text-[11px] tracking-wider uppercase mb-6 transition-colors self-start"
            >
              <ArrowLeft size={14} />
              Back
            </button>

            <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-3 block">TANGANIYAA</span>

            <h1
              className="font-serif text-white mb-2"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.05 }}
            >
              {product.name}
            </h1>

            <p
              className="text-gold text-lg tracking-widest uppercase mb-2"
              style={{ fontSize: '0.85rem', letterSpacing: '0.3em' }}
            >
              {product.tagline}
            </p>

            <p
              className="text-white/50 italic mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem' }}
            >
              {product.mood}
            </p>

            <hr className="gold mb-6" />

            <p className="text-white/60 text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: <Award size={14} className="text-gold" />, text: 'Golden Formulation' },
                { icon: <Zap size={14} className="text-gold" />, text: 'Long-lasting' },
                { icon: <Droplets size={14} className="text-gold" />, text: '8 Luxury Oils' },
                { icon: <Star size={14} className="text-gold" />, text: 'Strong Projection' },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-3"
                  style={{ background: 'rgba(107,79,13,0.12)', border: '1px solid rgba(107,79,13,0.25)' }}
                >
                  {f.icon}
                  <span className="text-white/70 text-[11px] tracking-wide">{f.text}</span>
                </div>
              ))}
            </div>

            {/* Fragrance Profile */}
            <div className="mb-8">
              <h4 className="text-[10px] tracking-[0.35em] text-gold uppercase mb-4">Fragrance Profile</h4>
              <div className="space-y-3">
                {[
                  { label: 'Top Notes', notes: product.topNotes },
                  { label: 'Heart Notes', notes: product.heartNotes },
                  { label: 'Base Notes', notes: product.baseNotes },
                ].map((n) => (
                  <div key={n.label} className="flex items-start gap-4">
                    <span className="text-[10px] tracking-wider text-white/40 uppercase min-w-[80px] mt-1">{n.label}</span>
                    <div className="flex flex-wrap gap-1">
                      {n.notes.map((note) => (
                        <span key={note} className="note-tag">{note}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Size Options */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[10px] tracking-[0.35em] text-gold uppercase">Select Size</h4>
                <span className="text-gold font-semibold text-lg">
                  ₹{product.sizes[selectedSize].price.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s, i) => (
                  <button
                    key={s.ml}
                    onClick={() => setSelectedSize(i)}
                    className={`size-btn ${selectedSize === i ? 'active' : ''}`}
                  >
                    {s.ml}ml
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-4">
              <button
                onClick={handleAdd}
                className="btn-gold flex-1 flex items-center justify-center gap-3 text-sm"
              >
                <ShoppingBag size={16} />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <a
                href="https://wa.me/919999999999?text=Hi%20TANGANIYAA!%20I%20want%20to%20order%20this%20product."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-5 text-[11px] flex items-center justify-center"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6" style={{ background: 'var(--brand-bg)', borderTop: '1px solid rgba(107,79,13,0.18)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">The Story</span>
          <h2
            className="font-serif text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700 }}
          >
            {product.name}: <span className="text-gold-gradient">{product.tagline}</span>
          </h2>
          <div className="divider-gold mb-8" />
          <p
            className="text-white/60 leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontStyle: 'italic' }}
          >
            {product.story}
          </p>
        </div>
      </section>

      {/* Related Products */}
      <section className="section-pad px-6" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto lg:px-10">
          <div className="text-center mb-12">
            <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-4 block">You May Also Love</span>
            <h2
              className="font-serif text-white"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700 }}
            >
              More from <span className="text-gold-gradient">TANGANIYAA</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="product-card block group">
                <div className="relative overflow-hidden" style={{ height: 260 }}>
                  <img src={p.image} alt={p.name} className="product-img w-full h-full object-cover" style={{ filter: 'brightness(1)' }} />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(18,175,197,0.5) 0%, transparent 55%)' }} />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-serif font-semibold group-hover:text-gold transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{p.name}</h3>
                  <p className="text-gold text-[11px] tracking-wider mt-1">{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
