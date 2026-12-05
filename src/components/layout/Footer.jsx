'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaTelegramPlane, FaWhatsapp, FaBitcoin } from 'react-icons/fa';
import { useState } from 'react';

const footerLinks = {
  Shop: [
    { href: '/products', label: 'All Products' },
    { href: '/products?category=k2-paper-sheets', label: 'K2 Paper Sheets' },
    { href: '/products?category=k2-liquid-spray', label: 'K2 Liquid Spray' },
    { href: '/products?category=k2-powder', label: 'K2 Powder' },
    { href: '/products?category=etomidate', label: 'Etomidate' },
    { href: '/products?category=vapes-kpods', label: 'K-Pods & Vapes' },
  ],
  Company: [
    { href: '/about', label: 'About Us' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
    { href: '/shipping', label: 'Shipping Info' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => { setStatus('done'); setEmail(''); setTimeout(() => setStatus('idle'), 3000); }, 800);
  };

  return (
    <footer className="relative bg-ink text-white overflow-hidden">

      {/* Watermark brand name */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-center pointer-events-none overflow-hidden select-none" aria-hidden>
        <span className="font-display font-bold text-transparent leading-none" style={{ fontSize: 'clamp(3rem,11vw,10rem)', WebkitTextStroke: '1px rgba(188,195,236,0.12)', marginTop: '-0.15em' }}>K2PaperK2Spray</span>
      </div>

      {/* Main grid */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-14">

          {/* Brand — spans 2 cols */}
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xl overflow-hidden group-hover:scale-105 transition-transform">
                <Image src="/images/k2paperk2spray-logo.png" alt="K2PaperK2Spray logo" width={42} height={42} className="object-contain" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-white font-bold text-lg tracking-tight">K2Paper<span className="text-accent">K2Spray</span></span>
                <span className="text-paper/40 text-[9px] tracking-[0.2em] uppercase mt-1">k2paperk2spray.com</span>
              </div>
            </Link>

            <p className="text-paper/60 text-sm leading-relaxed max-w-xs">Premium K2 paper sheets, K2 liquid spray and K2 powder. Strong, consistent quality with discreet worldwide shipping.</p>

            {/* Contact quick links */}
            <div className="space-y-2">
              <a href="https://t.me/+19102279379" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-paper/60 hover:text-white transition-colors">
                <FaTelegramPlane className="text-sky-300 text-xs shrink-0" /> Telegram &mdash; +1 910 227 9379
              </a>
              <a href="https://wa.me/19062613088" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-paper/60 hover:text-white transition-colors">
                <FaWhatsapp className="text-green-400 text-xs shrink-0" /> WhatsApp Support
              </a>

              {/* Payment method */}
              <div className="flex items-center gap-2.5 text-sm pt-1">
                <FaBitcoin className="text-accent text-2xl shrink-0" />
                <span className="text-paper/60 text-base">Payment: <span className="text-accent font-bold">Bitcoin (BTC) only</span></span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-5">{section}</h4>
              <ul className="space-y-3">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="group text-sm text-paper/60 hover:text-white transition-colors flex items-center gap-1.5">
                      <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-200 shrink-0" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Trust badges row */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {['Premium Quality', 'Strong & Consistent', 'Discreet Packaging', 'Secure Checkout', '48h Dispatch', 'Bitcoin (BTC) Payments'].map(b => (
              <span key={b} className="text-xs text-paper/50 font-medium flex items-center gap-1.5">
                <span className="w-1 h-1 bg-accent rounded-full" /> {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container mx-auto px-6 py-5 flex items-center justify-center">
          <p className="text-paper/40 text-xs">&copy; {new Date().getFullYear()} K2PaperK2Spray.com. All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
}
