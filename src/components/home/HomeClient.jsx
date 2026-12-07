'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { FaFlask, FaShoppingCart, FaStar, FaTruck, FaCheckCircle, FaQuoteLeft, FaBoxOpen, FaAtom, FaEye, FaLeaf, FaShieldAlt, FaGlobeAmericas, FaBitcoin } from 'react-icons/fa';
import { HiOutlineArrowRight as HiArrowRight } from 'react-icons/hi';
import { useCart } from '@/components/cart/CartProvider';
import HomeSEOContent from '@/components/seo/HomeSEOContent';

export default function HomeClient({ featuredProducts = [] }) {
  return (
    <div className="min-h-screen bg-paper">
      
      <Hero />
      <HeroDivider />
      <K2CategoriesSection />
      <FeaturedProductsSection products={featuredProducts} />
      <HowItWorksSection />
      <QualityBanner />
      <TestimonialsSection />
      <HomeSEOContent />
      <CTABanner />
    </div>
  );
}

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

/* -- Bento grid hero -- */
function Hero() {
  return (
    <section className="pt-32 pb-12 lg:pt-36 lg:pb-16 bg-paper">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Headline cell */}
          <div className="lg:col-span-7 bg-white border border-sky-100 rounded-[2rem] p-8 md:p-12 xl:p-14 flex flex-col justify-between shadow-sm">
            <div>
              <FadeUp>
                <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]">
                  <span className="w-8 h-px bg-accent" /> K2PaperK2Spray
                </span>
              </FadeUp>
              <FadeUp delay={0.08}>
                <h1 className="font-display text-[2.75rem] md:text-6xl xl:text-7xl font-bold text-ink tracking-tight leading-[1] mt-6">
                  The home of<br />K2 paper <span className="text-accent-dark">&amp;</span> spray.
                </h1>
              </FadeUp>
              <FadeUp delay={0.16}>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-6 max-w-lg">
                  Infused paper sheets, high-strength liquid spray and pure K2 powder &mdash; evenly dosed, batch-tested and shipped discreetly to 50+ countries.
                </p>
              </FadeUp>
              <FadeUp delay={0.24}>
                <div className="flex flex-wrap items-center gap-3 mt-9">
                  <Link href="/products" className="group inline-flex items-center gap-3 bg-ink hover:bg-sky-700 text-white font-bold pl-7 pr-2 py-2 rounded-full transition-all text-sm">
                    Shop the collection
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-ink transition-transform group-hover:translate-x-0.5"><HiArrowRight size={16} /></span>
                  </Link>
                  <Link href="/about" className="inline-flex items-center gap-2 border border-sky-200 hover:border-ink text-ink font-bold px-7 py-4 rounded-full transition-all text-sm">
                    Our standards
                  </Link>
                </div>
              </FadeUp>
            </div>
            <FadeUp delay={0.32}>
              <div className="flex items-center gap-4 mt-12 pt-7 border-t border-sky-100">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(n => (
                    <span key={n} className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white bg-paper">
                      <Image src={`/images/avatar-${n}.jpg`} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(n => <FaStar key={n} className="text-accent text-xs" />)}</div>
                  <p className="text-gray-600 text-xs mt-1"><span className="text-ink font-bold">10,000+</span> orders delivered worldwide</p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Photo cell */}
          <div className="lg:col-span-5 relative rounded-[2rem] overflow-hidden min-h-[340px] lg:min-h-[560px] shadow-sm">
            <Image src="/images/home/k2-spray.jpg" alt="K2 liquid spray bottle" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-ink text-[11px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Batch tested
            </span>
            <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-white font-bold text-xl leading-tight">Lab-consistent strength</p>
                <p className="text-paper/70 text-xs mt-1">Every batch checked before it ships</p>
              </div>
              <FaShieldAlt className="text-accent text-2xl shrink-0" />
            </div>
          </div>

          {/* Stat cells */}
          <div className="lg:col-span-4 bg-ink rounded-[2rem] p-7 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-white font-bold text-4xl leading-none">48h</p>
              <p className="text-paper/60 text-sm mt-2">Dispatch on every order</p>
            </div>
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 border border-white/15"><FaTruck className="text-accent text-xl" /></span>
          </div>
          <div className="lg:col-span-4 bg-accent rounded-[2rem] p-7 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-ink font-bold text-4xl leading-none">50+</p>
              <p className="text-ink/70 text-sm mt-2">Countries delivered, discreetly</p>
            </div>
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-ink/10 border border-ink/10"><FaGlobeAmericas className="text-ink text-xl" /></span>
          </div>
          <div className="lg:col-span-4 bg-white border border-sky-100 rounded-[2rem] p-7 flex items-center justify-between gap-4 shadow-sm">
            <div>
              <p className="font-display text-ink font-bold text-4xl leading-none">BTC</p>
              <p className="text-gray-600 text-sm mt-2">Bitcoin payments accepted</p>
            </div>
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-paper border border-sky-100"><FaBitcoin className="text-accent-dark text-xl" /></span>
          </div>

        </div>
      </div>
    </section>
  );
}

/* -- Hero Divider Ticker -- */
const TICKER_ITEMS = [
  'K2 Paper Sheets', 'K2 Liquid Spray', 'K2 Powder',
  '50+ Countries Delivered', '48h Dispatch', '10K+ Happy Customers',
  'Strong & Consistent', 'Discreet Packaging',
];

function HeroDivider() {
  return (
    <>
      <style>{`@keyframes synthaTicker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}.syntha-ticker{animation:synthaTicker 32s linear infinite;}`}</style>
      <div className="relative overflow-hidden bg-accent">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-accent to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-accent to-transparent z-10 pointer-events-none" />
        <div className="overflow-hidden py-4">
          <div className="syntha-ticker flex gap-10 whitespace-nowrap w-max">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.24em]">
                <span className="text-ink/80">{item}</span>
                <span className="text-ink">&#9670;</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* -- K2 Categories -- */
const k2Categories = [
  { n: '01', href: '/products?category=k2-paper-sheets', img: '/images/k2-paper/ak47-k2-paper.webp', title: 'K2 Paper Sheets', desc: 'Evenly coated A4 and letter-size infused sheets. Strong, odourless and discreet.' },
  { n: '02', href: '/products?category=k2-powder', img: '/images/home/k2-powder.jpg', title: 'K2 Powder', desc: 'Pure cannabinoid powder for making your own paper, spray or blends.' },
];

function K2CategoriesSection() {
  const [paper, powder] = k2Categories;
  return (
    <section className="py-20 lg:py-24 bg-paper">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Our Products</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight mt-4">Two formats.<br />One standard of strength.</h2>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 border border-sky-200 hover:border-ink text-ink font-bold px-6 py-3 rounded-full transition-all text-sm self-start md:self-auto">View all products <HiArrowRight size={14} /></Link>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Large tile */}
          <FadeUp className="lg:col-span-6">
            <Link href={paper.href} className="group relative block rounded-[2rem] overflow-hidden min-h-[380px] lg:min-h-[520px] h-full shadow-sm">
              <Image src={paper.img} alt={paper.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="absolute top-5 left-5 bg-white/90 backdrop-blur-md text-ink text-[11px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-full">{paper.n} &mdash; Most popular</span>
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-display text-white font-bold text-3xl md:text-4xl tracking-tight">{paper.title}</h3>
                  <p className="text-paper/70 text-sm leading-relaxed mt-2 max-w-sm">{paper.desc}</p>
                </div>
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent text-ink shrink-0 transition-transform group-hover:translate-x-1"><HiArrowRight size={20} /></span>
              </div>
            </Link>
          </FadeUp>
          {/* Powder tile */}
          <FadeUp className="lg:col-span-6">
            <Link href={powder.href} className="group relative block rounded-[2rem] overflow-hidden min-h-[380px] lg:min-h-[520px] h-full shadow-sm">
              <Image src={powder.img} alt={powder.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="absolute top-5 left-5 bg-white/90 backdrop-blur-md text-ink text-[11px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-full">{powder.n} &mdash; Make your own</span>
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-display text-white font-bold text-3xl md:text-4xl tracking-tight">{powder.title}</h3>
                  <p className="text-paper/70 text-sm leading-relaxed mt-2 max-w-sm">{powder.desc}</p>
                </div>
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent text-ink shrink-0 transition-transform group-hover:translate-x-1"><HiArrowRight size={20} /></span>
              </div>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* -- Featured Products -- */
function ProductCard({ product, addedId, onAddToCart }) {
  const displayPrice = product.price && product.price > 0
    ? product.price
    : product.priceVariants && product.priceVariants.length > 0
      ? product.priceVariants.reduce((min, v) => v.price < min ? v.price : min, product.priceVariants[0]?.price || 0)
      : 0;

  return (
    <div className="relative group bg-white border border-sky-100 rounded-2xl overflow-hidden hover:border-sky-300 transition-all duration-300 hover:shadow-xl hover:shadow-sky-100 flex flex-col h-full">
      {product.countInStock <= 0 && <div className="absolute top-3 left-3 z-10 bg-ink text-paper text-[10px] font-black px-3 py-1 rounded-full uppercase">Sold Out</div>}
      <Link href={`/products/${product.slug}`} className="relative block aspect-square bg-paper overflow-hidden shrink-0">
        {product.images?.[0] ? (
          <Image src={product.images[0]} alt={product.name} fill sizes="300px" className="object-cover transition-transform duration-500 group-hover:scale-105" onError={(e) => { e.target.onerror = null; e.target.src = '/images/home/lab-glassware.jpg'; }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center"><FaFlask className="text-gray-400 text-4xl" /></div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sky-600 text-[10px] font-black uppercase tracking-widest">{product.category}</span>
          <div className="flex gap-0.5">{[1,2,3,4,5].map(n => <FaStar key={n} className={`text-[9px] ${n <= Math.round(product.rating||0) ? 'text-accent' : 'text-gray-200'}`} />)}</div>
        </div>
        <Link href={`/products/${product.slug}`}><h3 className="font-display text-ink font-bold text-sm leading-snug hover:text-sky-600 transition-colors line-clamp-2 mb-3">{product.name}</h3></Link>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-sky-50">
          <div>
            <p className="text-xl font-black text-ink leading-none">&euro;{displayPrice.toFixed(2)}</p>
            <p className={`text-[10px] mt-0.5 font-semibold ${product.countInStock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>{product.countInStock > 0 ? 'In stock' : 'Out of stock'}</p>
          </div>
          {product.countInStock > 0 ? (
            <motion.button onClick={e => onAddToCart(e, product)} whileTap={{ scale: 0.93 }} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${addedId === product._id ? 'bg-emerald-500 text-white' : 'bg-sky-700 hover:bg-accent hover:text-ink text-white'}`}>
              {addedId === product._id ? <><FaCheckCircle /> Added</> : <><FaShoppingCart /> Add</>}
            </motion.button>
          ) : (
            <button disabled className="px-3 py-2 rounded-xl text-xs font-black uppercase bg-gray-100 text-gray-400 cursor-not-allowed">Sold Out</button>
          )}
        </div>
      </div>
    </div>
  );
}

function FeaturedProductsSection({ products = [] }) {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleAddToCart = (e, product) => {
    e.preventDefault(); e.stopPropagation();
    addToCart(product, 1);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1800);
    const button = e.currentTarget;
    const br = button.getBoundingClientRect();
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      const cr = cartIcon.getBoundingClientRect();
      const dot = document.createElement('div');
      dot.style.cssText = `position:fixed;z-index:9999;width:12px;height:12px;border-radius:50%;background:#2f3a9e;pointer-events:none;transition:transform 0.65s cubic-bezier(0.4,0,1,1),opacity 0.65s ease;top:${br.top + br.height / 2}px;left:${br.left + br.width / 2}px;`;
      document.body.appendChild(dot);
      requestAnimationFrame(() => { dot.style.transform = `translate(${cr.left - br.left}px,${cr.top - br.top}px) scale(0.3)`; dot.style.opacity = '0'; });
      setTimeout(() => { dot.remove(); cartIcon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 300 }); }, 680);
    }
  };

  return (
    <section className="py-24 bg-white border-y border-sky-100">
      <div className="container mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-sky-600 text-xs font-black uppercase tracking-[0.25em] mb-2">&#9670; Products</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight">Featured Products</h2>
              <p className="text-gray-600 text-sm mt-3">Our best-selling K2 paper sheets, liquid sprays and powders.</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-1.5 bg-paper border border-sky-200 text-ink hover:border-sky-400 hover:text-sky-600 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5">View all <HiArrowRight size={14} /></Link>
          </div>
        </FadeUp>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <FadeUp key={product._id} delay={i * 0.05}>
                <ProductCard product={product} addedId={addedId} onAddToCart={handleAddToCart} />
              </FadeUp>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-600"><FaFlask className="text-5xl mx-auto mb-4 opacity-20" /><p className="text-sm">No featured products at the moment.</p></div>
        )}
      </div>
    </section>
  );
}

/* -- How It Works -- */
const steps = [
  { n: '01', Icon: FaBoxOpen, title: 'Pick Your Format', desc: 'Choose K2 paper sheets, liquid spray or powder. Add to cart and checkout securely in minutes.' },
  { n: '02', Icon: FaShieldAlt, title: 'Quality Checked', desc: 'Every batch is tested for strength and consistency before it leaves our hands.' },
  { n: '03', Icon: FaTruck, title: 'Discreet Delivery', desc: 'Orders dispatched within 48h in plain unmarked packaging. Full tracking provided at every step.' },
];

function HowItWorksSection() {
  const tones = [
    { box: 'bg-white border border-sky-100', num: 'text-sky-100', title: 'text-ink', desc: 'text-gray-600', icon: 'bg-paper border border-sky-100 text-sky-600' },
    { box: 'bg-ink', num: 'text-white/10', title: 'text-white', desc: 'text-paper/60', icon: 'bg-white/10 border border-white/15 text-accent' },
    { box: 'bg-accent', num: 'text-ink/10', title: 'text-ink', desc: 'text-ink/70', icon: 'bg-ink/10 border border-ink/10 text-ink' },
  ];
  return (
    <section className="py-20 lg:py-24 bg-paper">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Process</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight mt-4">From order to your door<br />in three steps.</h2>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map(({ n, Icon, title, desc }, i) => {
            const t = tones[i % tones.length];
            return (
              <FadeUp key={n} delay={i * 0.1} className="h-full">
                <div className={`relative overflow-hidden rounded-[2rem] p-8 md:p-9 h-full min-h-[280px] flex flex-col justify-between shadow-sm ${t.box}`}>
                  <span className={`absolute -top-4 right-4 font-display font-bold text-[7rem] leading-none select-none ${t.num}`}>{n}</span>
                  <span className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${t.icon}`}><Icon className="text-xl" /></span>
                  <div className="relative mt-10">
                    <h3 className={`font-display font-bold text-2xl tracking-tight ${t.title}`}>{title}</h3>
                    <p className={`text-sm leading-relaxed mt-2 ${t.desc}`}>{desc}</p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -- Quality Banner -- */
function QualityBanner() {
  const facts = [
    { Icon: FaAtom, label: '99%', sub: 'Purity powder' },
    { Icon: FaEye, label: '3', sub: 'K2 formats' },
    { Icon: FaLeaf, label: '10K+', sub: 'Customers served' },
    { Icon: FaTruck, label: '48h', sub: 'Dispatch time' },
  ];
  return (
    <section className="py-20 lg:py-24 bg-white border-y border-sky-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 bg-ink rounded-[2rem] p-8 md:p-11 flex flex-col justify-between min-h-[320px]">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-accent text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Our Numbers</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight mt-4">Quality you can measure.</h2>
              <p className="text-paper/60 text-sm leading-relaxed mt-4 max-w-sm">Every batch is checked for strength and consistency, then sealed and packed to order.</p>
            </FadeUp>
            <Link href="/about" className="group inline-flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold pl-6 pr-2 py-2 rounded-full transition-all text-sm self-start mt-8">
              Our standards
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent text-ink"><HiArrowRight size={15} /></span>
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="relative col-span-2 rounded-[2rem] overflow-hidden min-h-[220px]">
              <Image src="/images/home/lab-scientists.jpg" alt="Clean laboratory" fill className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 58vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-3">
                <p className="text-ink font-black text-sm">Sealed &amp; fresh</p>
                <p className="text-gray-600 text-xs mt-0.5">Every order packed to order</p>
              </div>
            </div>
            {facts.map(({ Icon, label, sub }, i) => (
              <FadeUp key={sub} delay={i * 0.06} className="h-full">
                <div className="bg-paper border border-sky-100 rounded-[1.75rem] p-6 flex items-center justify-between gap-3 h-full">
                  <div>
                    <p className="font-display text-ink font-bold text-3xl md:text-4xl leading-none">{label}</p>
                    <p className="text-gray-600 text-xs md:text-sm mt-2">{sub}</p>
                  </div>
                  <span className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-sky-100"><Icon className="text-accent-dark text-lg" /></span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -- Testimonials -- */
const testimonials = [
  { text: "The K2 paper sheets are evenly coated and strong. Best I've ordered online, and it arrived in three days.", author: "J. Smith", role: "Verified Buyer", avatar: "J" },
  { text: "Fast shipping, excellent service. The liquid spray is consistent every single time we order.", author: "L. Johnson", role: "Repeat Customer", avatar: "L" },
  { text: "We rely on K2PaperK2Spray for all our K2 needs. Packaging is plain and discreet, exactly as promised.", author: "M. Williams", role: "Verified Buyer", avatar: "M" },
  { text: "The powder is clean and potent. Made my own sheets with it and the results were great.", author: "A. Rodriguez", role: "Repeat Customer", avatar: "A" },
  { text: "Great results on every order. K2PaperK2Spray is my go-to for paper and spray.", author: "K. Chen", role: "Verified Buyer", avatar: "K" },
  { text: "Prompt support and discreet packaging. Exactly what I needed.", author: "T. Okafor", role: "Verified Buyer", avatar: "T" },
];

function TestimonialsSection() {
  const [lead, ...rest] = testimonials;
  return (
    <section className="py-20 lg:py-24 bg-paper">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-sky-600 text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-accent" /> Testimonials</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight mt-4">What customers say.</h2>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <FadeUp className="lg:col-span-5">
            <div className="bg-ink rounded-[2rem] p-8 md:p-11 h-full flex flex-col justify-between min-h-[340px]">
              <div>
                <FaQuoteLeft className="text-accent text-3xl" />
                <p className="font-display text-white text-2xl md:text-3xl font-medium leading-snug tracking-tight mt-6">{lead.text}</p>
              </div>
              <div className="flex items-center justify-between gap-4 pt-7 mt-8 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center text-ink font-black text-sm shrink-0">{lead.avatar}</div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">{lead.author}</p>
                    <p className="text-paper/50 text-xs">{lead.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">{[1,2,3,4,5].map(n => <FaStar key={n} className="text-accent text-xs" />)}</div>
              </div>
            </div>
          </FadeUp>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rest.slice(0, 4).map(({ text, author, role, avatar }, i) => (
              <FadeUp key={i} delay={i * 0.06} className="h-full">
                <div className="bg-white border border-sky-100 rounded-[1.75rem] p-6 md:p-7 h-full flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex gap-0.5 mb-4">{[1,2,3,4,5].map(n => <FaStar key={n} className="text-accent text-xs" />)}</div>
                    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
                  </div>
                  <div className="flex items-center gap-3 pt-5 mt-5 border-t border-sky-50">
                    <div className="w-10 h-10 rounded-full bg-paper border border-sky-100 flex items-center justify-center text-ink font-black text-sm shrink-0">{avatar}</div>
                    <div>
                      <p className="text-ink font-bold text-sm leading-tight">{author}</p>
                      <p className="text-gray-500 text-xs">{role}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -- CTA Banner -- */
function CTABanner() {
  return (
    <section className="pb-20 lg:pb-24 pt-4 bg-paper">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 bg-accent rounded-[2rem] p-8 md:p-12 flex flex-col justify-between min-h-[300px]">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-ink text-[11px] font-black uppercase tracking-[0.25em]"><span className="w-8 h-px bg-ink" /> Get started today</span>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-ink tracking-tight leading-[1] mt-5">Order your K2 today.</h2>
              <p className="text-ink/70 text-base max-w-xl mt-5">Join thousands of customers who trust K2PaperK2Spray for premium K2 paper sheets, liquid spray and powder &mdash; discreetly delivered.</p>
            </FadeUp>
            <Link href="/products" className="group inline-flex items-center gap-3 bg-ink hover:bg-sky-700 text-white font-bold pl-7 pr-2 py-2 rounded-full transition-all text-sm self-start mt-9">
              Shop now
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-ink transition-transform group-hover:translate-x-0.5"><HiArrowRight size={16} /></span>
            </Link>
          </div>
          <a href="https://t.me/redroom66888" target="_blank" rel="noopener noreferrer" className="group lg:col-span-4 bg-ink rounded-[2rem] p-8 md:p-10 flex flex-col justify-between min-h-[220px]">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 border border-white/15 text-accent self-start"><HiArrowRight size={22} className="-rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            <div className="mt-8">
              <h3 className="font-display text-white font-bold text-2xl md:text-3xl tracking-tight">Message us on Telegram</h3>
              <p className="text-paper/60 text-sm mt-2">Questions about an order? We reply fast.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
