import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--brand-bg)', borderTop: '1px solid rgba(107,79,13,0.25)' }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span
                className="text-gold-gradient font-serif text-2xl font-bold tracking-widest block"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                TANGANIYAA
              </span>
              <span className="text-[10px] tracking-[0.3em] text-gold uppercase">
                Luxury Perfume
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Not Just a Perfume, A Presence.
            </p>
            <p className="text-white/40 text-xs leading-relaxed">
              Crafted with 8 rare luxury oils. Inspired by Bollywood. Worn by those who live with purpose.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-circle w-10 h-10"
                style={{ width: 40, height: 40 }}
              >
                <Instagram size={16} className="text-gold" />
              </a>
              <a
                href="tel:+919999999999"
                className="icon-circle w-10 h-10"
                style={{ width: 40, height: 40 }}
              >
                <Phone size={16} className="text-gold" />
              </a>
              <a
                href="mailto:hello@tanganiyaa.com"
                className="icon-circle w-10 h-10"
                style={{ width: 40, height: 40 }}
              >
                <Mail size={16} className="text-gold" />
              </a>
            </div>
          </div>

          {/* Collection */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-6 font-medium">
              Collection
            </h4>
            <ul className="space-y-3">
              {['T-01 Fresh & Elegant', 'T-02 Bold & Magnetic', 'T-03 Trippy & Intense', 'T-04 Smooth & Classy', 'T-05 Royal & Deep', 'T-06 Signature Exclusive'].map((item, i) => {
                const id = item.split(' ')[0];
                return (
                  <li key={i}>
                    <Link
                      to={`/product/${id}`}
                      className="text-white/50 text-xs hover:text-gold transition-colors duration-300 tracking-wide"
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-6 font-medium">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Shop', path: '/shop' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
                { label: 'Shipping Policy', path: '/shipping-policy' },
                { label: 'Return Policy', path: '/return-policy' },
                { label: 'Privacy Policy', path: '/privacy-policy' },
                { label: 'Terms & Conditions', path: '/terms' },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-white/50 text-xs hover:text-gold transition-colors duration-300 tracking-wide"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] tracking-[0.3em] text-gold uppercase mb-6 font-medium">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@tanganiyaa.com" className="text-white/50 text-xs hover:text-gold transition-colors">
                  hello@tanganiyaa.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <a href="tel:+919999999999" className="text-white/50 text-xs hover:text-gold transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/50 text-xs hover:text-gold transition-colors">
                  @tanganiyaa_official
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-xs">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
            <div className="mt-8">
              <p className="text-[10px] tracking-[0.15em] text-white/30 uppercase mb-3">DM for Quick Orders</p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-[10px] py-2.5 px-5 inline-block"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(107,79,13,0.18)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-[11px] tracking-wider">
            © 2024 TANGANIYAA. All rights reserved.
          </p>
          <p className="text-white/30 text-[11px] tracking-wider italic font-cormorant text-sm">
            "TANGANIYAA — Not Just a Perfume, A Presence."
          </p>
          <p className="text-white/20 text-[10px] tracking-wider">
            Crafted with passion. Made in India.
          </p>
        </div>
      </div>
    </footer>
  );
}
