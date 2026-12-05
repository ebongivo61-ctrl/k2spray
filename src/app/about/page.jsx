'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import { FaShieldAlt, FaTruck, FaBoxOpen, FaHeadset, FaFlask, FaCheckCircle } from 'react-icons/fa';

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

const stats = [
  { val: '3', label: 'K2 product lines' },
  { val: '100%', label: 'Discreet packaging' },
  { val: '10K+', label: 'Customers served' },
  { val: '48h', label: 'Dispatch time' },
];

const values = [
  { Icon: FaFlask, title: 'Consistent quality', text: 'Every batch is checked before it goes on sale, so you get the same strength and quality on every single order — no exceptions.' },
  { Icon: FaShieldAlt, title: 'Discreet and secure delivery', text: 'Orders are packaged in plain, unmarked parcels with no external branding. Transactions are processed through industry-standard encryption. We never share or sell customer data.' },
  { Icon: FaTruck, title: 'Worldwide reach, local speed', text: 'Express and standard courier options to most countries. Every shipment includes tracking from door to door. Our average dispatch time is under 48 hours from confirmation.' },
  { Icon: FaHeadset, title: 'Dedicated customer support', text: 'Our support team responds quickly via WhatsApp and Telegram. Whether you need help choosing a product or resolving a shipping issue, we are here to help.' },
  { Icon: FaBoxOpen, title: 'Focused catalog', text: 'We keep our range tight — K2 paper, spray and powder — so every product stays in stock and up to standard.' },
  { Icon: FaCheckCircle, title: 'Fair dispute resolution', text: 'If something goes wrong, we fix it. Claims and refunds are processed within 7 business days. No automated runaround, no lengthy disputes.' },
];

const promises = [
  ['Quality-checked batches', 'Every batch is inspected before listing to keep quality consistent.'],
  ['No substitutions — ever', 'You receive exactly what you order, every time. No silent swaps.'],
  ['48-hour dispatch', 'Orders are processed and dispatched within two business days of confirmation.'],
  ['Plain packaging worldwide', 'Discreet, unmarked parcels on every shipment, to every destination.'],
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper">

      {/* Hero — bento */}
      <section className="pt-32 lg:pt-36 pb-8">
        <div className="container mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 px-2">
            <Link href="/" className="hover:text-sky-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-semibold">About</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Headline tile */}
            <div className="lg:col-span-7 bg-white border border-sky-100 rounded-[2rem] p-8 md:p-12 xl:p-14 flex flex-col justify-between shadow-sm min-h-[380px]">
              <div>
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]">
                    <span className="w-8 h-px bg-accent" /> About K2PaperK2Spray
                  </span>
                  <h1 className="font-display text-[2.5rem] md:text-6xl font-bold text-ink tracking-tight leading-[1.02] mt-6">
                    Premium K2, shipped fast &amp; discreet.
                  </h1>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-6 max-w-lg">
                    K2PaperK2Spray is a specialist supplier of K2 paper sheets, K2 liquid spray and cannabinoid K2 powder &mdash; serving 50+ countries with consistent quality, fast dispatch and plain packaging on every order.
                  </p>
                </motion.div>
              </div>
              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center gap-3 mt-10 pt-7 border-t border-sky-100">
                  <Link href="/products" className="group inline-flex items-center gap-3 bg-ink hover:bg-sky-700 text-white font-bold pl-7 pr-2 py-2 rounded-full transition-all text-sm">
                    Browse products
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-ink transition-transform group-hover:translate-x-0.5"><HiOutlineArrowRight size={16} /></span>
                  </Link>
                  <a href="https://wa.me/19062613088" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-sky-200 hover:border-ink text-ink font-bold px-7 py-4 rounded-full transition-all text-sm">
                    Contact us
                  </a>
                </div>
              </FadeUp>
            </div>
            {/* Photo tile */}
            <div className="lg:col-span-5 relative rounded-[2rem] overflow-hidden min-h-[300px] lg:min-h-auto shadow-sm">
              <Image src="/images/home/lab-scientists.jpg" alt="Scientists at work in a clean laboratory" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span className="absolute top-5 left-5 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-ink text-[11px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Since day one
              </span>
              <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5">
                <p className="font-display text-white font-bold text-lg leading-tight">Built on consistency</p>
                <p className="text-paper/70 text-xs mt-1">Same strong product, every single order</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats tiles */}
      <section className="py-4">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ val, label }, i) => (
              <FadeUp key={label} delay={i * 0.06} className="h-full">
                <div className={`rounded-[1.75rem] p-6 md:p-7 h-full ${i === 1 ? 'bg-ink' : i === 2 ? 'bg-accent' : 'bg-white border border-sky-100 shadow-sm'}`}>
                  <p className={`font-display font-bold text-3xl md:text-4xl leading-none ${i === 1 ? 'text-white' : 'text-ink'}`}>{val}</p>
                  <p className={`text-xs md:text-sm mt-2 ${i === 1 ? 'text-paper/60' : i === 2 ? 'text-ink/70' : 'text-gray-600'}`}>{label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Story — split tiles */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-white border border-sky-100 rounded-[2rem] p-8 md:p-11 shadow-sm flex flex-col justify-center">
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Our story</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mt-4 mb-6">Quality shouldn&apos;t be complicated.</h2>
                <div className="space-y-5 text-gray-600 leading-relaxed text-sm md:text-base">
                  <p>
                    K2PaperK2Spray was founded on a simple premise: getting strong, high-quality K2 products shouldn&apos;t be complicated or risky. We set out to build a store that pairs consistent product with the speed and discretion customers expect.
                  </p>
                  <p>
                    Today our catalog focuses on <strong className="text-ink">K2 paper sheets, K2 liquid spray and cannabinoid K2 powder</strong>. Every batch we stock is quality-checked before it&apos;s listed, so you get the same strong product every time.
                  </p>
                  <p>
                    Our team understands what reliable supply means. Orders are packed in plain unmarked packaging, dispatched within 48 hours, and shipped discreetly to over 50 countries.
                  </p>
                </div>
              </FadeUp>
            </div>
            <div className="lg:col-span-5 relative rounded-[2rem] overflow-hidden min-h-[280px] shadow-sm">
              <Image src="/images/home/lab-glassware.jpg" alt="Clean laboratory glassware" fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 42vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-3">
                <p className="text-ink font-black text-sm">Lab-grade standards</p>
                <p className="text-gray-600 text-xs mt-0.5">Checked before listing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we stand for — tile grid */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <FadeUp>
            <div className="mb-10">
              <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Our values</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight mt-4">What we stand for.</h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map(({ Icon, title, text }, i) => (
              <FadeUp key={title} delay={i * 0.05} className="h-full">
                <div className="bg-white border border-sky-100 rounded-[1.75rem] p-7 h-full shadow-sm hover:border-sky-300 transition-colors">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-paper border border-sky-100 mb-5"><Icon className="text-accent-dark text-lg" /></span>
                  <h3 className="font-display text-ink font-bold text-lg mb-2 tracking-tight">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Four promises — numbered tiles */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-ink rounded-[2rem] p-8 md:p-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-accent text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Our promises</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mt-4 mb-10">Four things you can count on.</h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promises.map(([title, desc], i) => (
                <FadeUp key={title} delay={i * 0.06} className="h-full">
                  <div className="bg-white/[0.06] border border-white/10 rounded-[1.5rem] p-6 md:p-7 h-full flex gap-5">
                    <span className="font-display text-accent font-bold text-3xl leading-none">0{i + 1}</span>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1.5">{title}</h3>
                      <p className="text-paper/60 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA — green tile */}
      <section className="pb-20 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-accent rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <FadeUp>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight leading-[1.05]">Ready to get started?</h2>
              <p className="text-ink/70 text-base max-w-xl mt-4">Browse our K2 paper sheets, K2 liquid spray and cannabinoid K2 powder. Every order ships fast and discreet.</p>
            </FadeUp>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/products" className="group inline-flex items-center gap-3 bg-ink hover:bg-sky-700 text-white font-bold pl-7 pr-2 py-2 rounded-full transition-all text-sm">
                Browse products
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-ink transition-transform group-hover:translate-x-0.5"><HiOutlineArrowRight size={16} /></span>
              </Link>
              <a href="https://wa.me/19062613088" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-2 border-ink/20 hover:border-ink text-ink font-bold px-7 py-4 rounded-full transition-all text-sm">
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
