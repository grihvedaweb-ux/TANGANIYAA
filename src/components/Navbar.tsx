import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Collection', path: '/shop' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none">
            <span
              className="text-gold-gradient font-serif text-2xl font-bold tracking-widest"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              TANGANIYAA
            </span>
            <span className="text-[10px] tracking-[0.35em] text-gold uppercase">
              Luxury Perfume
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                  location.pathname === l.path
                    ? 'text-gold'
                    : 'text-white/70 hover:text-gold'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/shop"
              className="relative group"
              aria-label="Shop"
            >
              <ShoppingBag
                size={20}
                className="text-white/70 group-hover:text-gold transition-colors duration-300"
              />
            </Link>
            <Link to="/shop" className="btn-gold text-[10px] py-3 px-7">
              Shop Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white/80 hover:text-gold transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(18, 175, 197, 0.97)', borderTop: '1px solid rgba(107,79,13,0.32)' }}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-[12px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                location.pathname === l.path ? 'text-gold' : 'text-white/70 hover:text-gold'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/shop" className="btn-gold text-center mt-2">
            Shop Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
