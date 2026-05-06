import { useState } from 'react';
import { Mail, Phone, Instagram, MapPin, Send, Clock } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = `w-full bg-transparent border px-5 py-4 text-sm text-white placeholder-white/25 focus:outline-none transition-all duration-300 focus:border-gold/90`;
  const inputStyle = { borderColor: 'rgba(107,79,13,0.32)', background: 'rgba(255,255,255,0.02)' };

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Contact hero"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.95) saturate(0.4)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(18,175,197,0.34), rgba(18,175,197,0.72))' }} />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] tracking-[0.5em] text-gold uppercase mb-5 block">Get in Touch</span>
          <h1
            className="font-serif text-white text-glow mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 7vw, 6rem)', fontWeight: 800 }}
          >
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
          <div className="divider-gold mb-5" />
          <p className="text-white/50 text-sm max-w-lg mx-auto">
            Have a question, want to place a custom order, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-pad" style={{ background: 'var(--brand-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-5 block">Reach Out</span>
              <h2
                className="font-serif text-white mb-4"
                style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700 }}
              >
                We're Here<br /><span className="text-gold-gradient">For You</span>
              </h2>
              <div className="divider-gold mb-8" style={{ marginLeft: 0 }} />

              <div className="space-y-6 mb-10">
                {[
                  { icon: <Mail size={18} className="text-gold" />, label: 'Email', value: 'hello@tanganiyaa.com', href: 'mailto:hello@tanganiyaa.com' },
                  { icon: <Phone size={18} className="text-gold" />, label: 'Phone / WhatsApp', value: '+91 99999 99999', href: 'tel:+919999999999' },
                  { icon: <Instagram size={18} className="text-gold" />, label: 'Instagram', value: '@tanganiyaa_official', href: 'https://instagram.com' },
                  { icon: <MapPin size={18} className="text-gold" />, label: 'Location', value: 'Mumbai, Maharashtra, India', href: undefined },
                  { icon: <Clock size={18} className="text-gold" />, label: 'Response Time', value: 'Within 4-6 hours', href: undefined },
                ].map((c, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="icon-circle" style={{ width: 48, height: 48 }}>
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-white/40 text-[10px] tracking-wider uppercase mb-0.5">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-white/80 text-sm hover:text-gold transition-colors">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-white/80 text-sm">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="p-6"
                style={{ background: 'rgba(107,79,13,0.12)', border: '1px solid rgba(107,79,13,0.32)' }}
              >
                <p
                  className="text-white/60 italic text-sm leading-relaxed mb-4"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem' }}
                >
                  "DM us for quick orders. We respond fast and can have your fragrance delivered within 2-5 working days across India."
                </p>
                <a
                  href="https://wa.me/919999999999?text=Hi%20TANGANIYAA!%20I%20want%20to%20place%20an%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold text-[10px] py-3 px-6 inline-flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Quick Order on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="glass p-8 lg:p-10">
                <h3
                  className="font-serif text-white text-2xl font-semibold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Send a Message
                </h3>
                <p className="text-white/40 text-xs tracking-wider mb-8">All fields are required</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] tracking-[0.3em] text-gold uppercase block mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.3em] text-gold uppercase block mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.3em] text-gold uppercase block mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.3em] text-gold uppercase block mb-2">Message</label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Tell us more..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-gold w-full flex items-center justify-center gap-3 text-sm py-4"
                  >
                    <Send size={16} />
                    {sent ? 'Message Sent!' : 'Send Message'}
                  </button>
                </form>

                {sent && (
                  <div
                    className="mt-4 p-4 text-center text-sm"
                    style={{ background: 'rgba(107,79,13,0.18)', border: '1px solid rgba(107,79,13,0.42)', color: '#6B4F0D' }}
                  >
                    Thank you! We'll get back to you within 4–6 hours.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
