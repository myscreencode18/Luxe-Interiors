import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-cream-50">
      {/* Top bar */}
      <div className="border-b border-cream-50/10">
        <div className="container-luxe py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="font-display text-3xl font-light tracking-widest text-cream-50">
                LUXE<span className="text-gold">.</span>
              </Link>
              <p className="font-body text-sm text-cream-50/50 mt-4 leading-relaxed">
                Crafting interiors that tell the story of the people who live within them.
              </p>
              <div className="flex gap-4 mt-8">
                {[Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 border border-cream-50/20 flex items-center justify-center text-cream-50/50 hover:border-gold hover:text-gold transition-all duration-300">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="label-sm text-gold mb-6">Explore</h4>
              <ul className="space-y-3">
                {[['Projects', '/projects'], ['Services', '/services'], ['Process', '/process'], ['About', '/about']].map(([label, href]) => (
                  <li key={href}>
                    <Link to={href} className="font-body text-sm text-cream-50/60 hover:text-gold transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="label-sm text-gold mb-6">Services</h4>
              <ul className="space-y-3">
                {['Residential Design', 'Commercial Design', 'Turnkey Projects', 'Consultation'].map(s => (
                  <li key={s}>
                    <Link to="/services" className="font-body text-sm text-cream-50/60 hover:text-gold transition-colors">
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="label-sm text-gold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-gold mt-1 shrink-0" />
                  <span className="font-body text-sm text-cream-50/60">Studio 14, The Design Hub<br />Bandra West, Mumbai 400050</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={14} className="text-gold shrink-0" />
                  <a href="tel:+919876543210" className="font-body text-sm text-cream-50/60 hover:text-gold transition-colors">+91 98765 43210</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={14} className="text-gold shrink-0" />
                  <a href="mailto:hello@luxeinteriors.in" className="font-body text-sm text-cream-50/60 hover:text-gold transition-colors">hello@luxeinteriors.in</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-cream-50/30 tracking-widest">© 2024 LUXE INTERIORS STUDIO. ALL RIGHTS RESERVED.</p>
        <Link to="/admin" className="font-body text-xs text-cream-50/20 hover:text-gold/60 transition-colors tracking-widest">
          ADMIN
        </Link>
      </div>
    </footer>
  )
}
