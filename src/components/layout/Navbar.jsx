'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import { useCart } from '@/components/cart/CartProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShoppingCart, FaUser, FaSearch, FaLeaf, FaFileAlt, FaSprayCan, FaTimes, FaChevronDown, FaChevronRight, FaSignOutAlt, FaUserShield, FaFlask, FaTruck, FaBitcoin, FaSmoking } from 'react-icons/fa';
import { HiMenu } from 'react-icons/hi';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const shopCategories = [
  { href: '/products?category=k2-paper-sheets', label: 'K2 Paper Sheets', Icon: FaFileAlt, desc: 'Infused A4 & letter sheets' },
  { href: '/products?category=k2-liquid-spray', label: 'K2 Liquid Spray', Icon: FaSprayCan, desc: 'High-strength liquid spray' },
  { href: '/products?category=k2-powder', label: 'K2 Powder', Icon: FaLeaf, desc: 'Pure cannabinoid powder' },
  { href: '/products?category=etomidate', label: 'Etomidate', Icon: FaFlask, desc: 'Etomidate powders & crystals' },
  { href: '/products?category=vapes-kpods', label: 'K-Pods & Vapes', Icon: FaSmoking, desc: 'Etomidate K-Pods & disposables' },
];

function Wordmark({ className = '' }) {
  return (
    <span className={`font-display font-bold tracking-tight ${className}`}>
      K2Paper<span className="text-accent-dark">K2Spray</span>
    </span>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const shopRef = useRef(null);
  const userRef = useRef(null);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const cartCount = cart ? cart.reduce((s, i) => s + i.quantity, 0) : 0;

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setShopOpen(false);
    setUserMenuOpen(false);
    setMobileShopOpen(false);
  }, [pathname]);
  useEffect(() => { if (searchOpen) searchRef.current?.focus(); }, [searchOpen]);

  // Scroll-aware header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (shopRef.current && !shopRef.current.contains(e.target)) setShopOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // Keyboard shortcuts: Ctrl/Cmd+K to open search, Esc to close
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setShopOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll when mobile menu or search overlay open
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, searchOpen]);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (searchQuery.trim()) window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
  }, [searchQuery]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-40">
        {/* Announcement bar */}
        <div className="bg-ink text-paper/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-center gap-6 text-[11px] font-semibold tracking-wide uppercase">
            <span className="hidden sm:flex items-center gap-1.5"><FaTruck className="text-accent" size={11} /> Discreet worldwide shipping</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> 48h dispatch</span>
            <span className="hidden md:flex items-center gap-1.5"><FaBitcoin className="text-accent" size={11} /> Bitcoin payments</span>
          </div>
        </div>

        {/* Main header */}
        <header className={`transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg border-b border-sky-200 shadow-md' : 'bg-paper/90 backdrop-blur-md border-b border-sky-100'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>

              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center shadow-sm overflow-hidden group-hover:scale-105 transition-transform">
                  <Image src="/images/k2paperk2spray-logo.png" alt="K2PaperK2Spray logo" width={36} height={36} className="object-contain" priority />
                </div>
                <div className="flex flex-col leading-none">
                  <Wordmark className="text-ink text-[15px]" />
                  <span className="text-gray-500 text-[9px] tracking-[0.18em] uppercase font-medium hidden sm:block mt-0.5">k2paperk2spray.com</span>
                </div>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.slice(0, 1).map(({ href, label }) => {
                  const active = pathname === href;
                  return (
                    <Link key={href} href={href} className="relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors">
                      {active && (
                        <motion.span layoutId="navPill" className="absolute inset-0 bg-sky-50 rounded-lg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                      )}
                      <span className={`relative z-10 ${active ? 'text-sky-600' : 'text-ink hover:text-sky-600'}`}>{label}</span>
                    </Link>
                  );
                })}

                {/* Shop dropdown */}
                <div className="relative" ref={shopRef}>
                  <button
                    onClick={() => setShopOpen(o => !o)}
                    className="relative flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-colors"
                    aria-expanded={shopOpen}
                  >
                    {(shopOpen || pathname.startsWith('/products')) && (
                      <motion.span layoutId="navPill" className="absolute inset-0 bg-sky-50 rounded-lg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className={`relative z-10 flex items-center gap-1.5 ${shopOpen || pathname.startsWith('/products') ? 'text-sky-600' : 'text-ink hover:text-sky-600'}`}>
                      Shop <FaChevronDown size={9} className={`transition-transform duration-200 ${shopOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  <AnimatePresence>
                    {shopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 w-64"
                      >
                        <div className="bg-white border border-sky-100 rounded-2xl shadow-xl shadow-sky-100/60 overflow-hidden">
                          <div className="h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
                          <div className="p-2">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest px-3 py-1.5">Categories</p>
                            {shopCategories.map(({ href, label, Icon, desc }) => (
                              <Link key={href} href={href} onClick={() => setShopOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sky-50 group/item transition-all">
                                <div className="w-7 h-7 rounded-lg bg-sky-50 flex items-center justify-center shrink-0 group-hover/item:bg-sky-100 transition-colors">
                                  <Icon className="text-sky-500 text-[10px]" />
                                </div>
                                <div>
                                  <p className="text-ink text-sm font-semibold group-hover/item:text-sky-600 transition-colors leading-none">{label}</p>
                                  <p className="text-gray-500 text-xs mt-0.5">{desc}</p>
                                </div>
                              </Link>
                            ))}
                            <div className="mt-1 pt-2 border-t border-sky-50">
                              <Link href="/products" onClick={() => setShopOpen(false)} className="flex items-center justify-center py-1.5 text-xs text-sky-500 hover:text-sky-600 font-semibold transition-colors">View all &rarr;</Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navLinks.slice(1).map(({ href, label }) => {
                  const active = pathname === href;
                  return (
                    <Link key={href} href={href} className="relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors">
                      {active && (
                        <motion.span layoutId="navPill" className="absolute inset-0 bg-sky-50 rounded-lg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                      )}
                      <span className={`relative z-10 ${active ? 'text-sky-600' : 'text-ink hover:text-sky-600'}`}>{label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-1.5">
                {/* Search trigger — desktop */}
                <button
                  onClick={() => setSearchOpen(true)}
                  className="hidden md:flex items-center gap-2 h-9 pl-3 pr-2.5 rounded-xl border border-sky-200 text-gray-500 hover:text-sky-600 hover:border-sky-400 hover:bg-sky-50/60 transition-all"
                >
                  <FaSearch size={12} />
                  <span className="text-xs">Search</span>
                  <kbd className="hidden lg:inline-flex items-center gap-0.5 ml-1 px-1.5 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-[10px] font-semibold text-gray-500">Ctrl K</kbd>
                </button>
                <button
                  onClick={() => setSearchOpen(true)}
                  className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl text-ink hover:text-sky-600 hover:bg-sky-50 transition-all"
                  aria-label="Search"
                >
                  <FaSearch size={14} />
                </button>

                {/* Cart */}
                <Link href="/cart" className="relative cart-icon w-9 h-9 flex items-center justify-center rounded-xl text-ink hover:text-sky-600 hover:bg-sky-50 transition-all">
                  <FaShoppingCart size={15} />
                  {cartCount > 0 && (
                    <motion.span key={cartCount} initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 bg-accent text-ink text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center leading-none">
                      {cartCount}
                    </motion.span>
                  )}
                </Link>

                {/* User — desktop only */}
                {mounted && (
                  user ? (
                    <div className="relative hidden md:block" ref={userRef}>
                      <button
                        onClick={() => setUserMenuOpen(o => !o)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-all ${userMenuOpen ? 'border-sky-400 text-sky-600 bg-sky-50/60' : 'border-sky-200 hover:border-sky-400 text-ink hover:text-sky-600'}`}
                      >
                        <div className="w-6 h-6 rounded-full bg-sky-600 flex items-center justify-center text-white text-xs font-black">{user.name.charAt(0).toUpperCase()}</div>
                        <span className="hidden lg:block font-medium">{user.name.split(' ')[0]}</span>
                        <FaChevronDown size={8} className={`transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {userMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-48 bg-white border border-sky-100 rounded-2xl shadow-xl py-1.5 z-50"
                          >
                            <div className="px-4 py-2 border-b border-sky-50 mb-1">
                              <p className="text-sm font-bold text-ink truncate">{user.name}</p>
                              <p className="text-xs text-gray-400 truncate">{user.email}</p>
                            </div>
                            <Link href="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink hover:text-sky-600 hover:bg-sky-50 transition-colors">
                              <FaUser size={12} /> Profile
                            </Link>
                            {user.isAdmin && (
                              <Link href="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink hover:text-sky-600 hover:bg-sky-50 transition-colors">
                                <FaUserShield size={12} /> Admin
                              </Link>
                            )}
                            <div className="border-t border-sky-50 my-1" />
                            <button onClick={() => { setUserMenuOpen(false); logout(); }} className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm text-ink hover:text-sky-600 hover:bg-sky-50 transition-colors">
                              <FaSignOutAlt size={12} /> Sign out
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    null
                  )
                )}

                {/* Hamburger — mobile only */}
                <button
                  onClick={() => setMenuOpen(true)}
                  className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-sky-50 hover:bg-sky-100 text-ink transition-all"
                  aria-label="Open menu"
                >
                  <HiMenu size={20} />
                </button>
              </div>

            </div>
          </div>
        </header>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-24 sm:pt-32 bg-ink/50 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-sky-100"
            >
              <form onSubmit={handleSearch} className="flex items-center gap-3 px-5 py-4 border-b border-sky-50">
                <FaSearch className="text-sky-500 shrink-0" size={16} />
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search K2 paper, spray, powder..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-ink text-base outline-none placeholder-gray-400"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="text-gray-400 hover:text-ink shrink-0">
                  <FaTimes size={14} />
                </button>
              </form>
              <div className="p-3">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold px-2 pb-2">Quick categories</p>
                <div className="grid grid-cols-1 gap-1">
                  {shopCategories.map(({ href, label, Icon, desc }) => (
                    <Link key={href} href={href} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sky-50 transition-all group/item">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center shrink-0 group-hover/item:bg-sky-100 transition-colors">
                        <Icon className="text-sky-500 text-xs" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-ink text-sm font-semibold leading-none">{label}</p>
                        <p className="text-gray-400 text-xs mt-0.5 truncate">{desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-[300px] bg-paper border-l border-sky-100 flex flex-col"
            >
              {/* Accent top line */}
              <div className="h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent shrink-0" />

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-sky-100 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-white border border-sky-100 flex items-center justify-center overflow-hidden">
                    <Image src="/images/k2paperk2spray-logo.png" alt="K2PaperK2Spray logo" width={28} height={28} className="object-contain" />
                  </div>
                  <Wordmark className="text-ink text-sm" />
                </div>
                <button onClick={() => setMenuOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-white hover:bg-sky-50 text-ink transition-all">
                  <FaTimes size={14} />
                </button>
              </div>

              {/* Search bar — opens overlay */}
              <button
                onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
                className="flex items-center gap-2 mx-4 my-3 bg-white border border-sky-100 rounded-xl px-3 py-2.5 text-left shrink-0"
              >
                <FaSearch className="text-gray-400 text-xs shrink-0" />
                <span className="text-gray-400 text-sm">Search products...</span>
              </button>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-3 py-3">
                <div className="space-y-1 mb-4">
                  {navLinks.slice(0, 1).map(({ href, label }, i) => (
                    <motion.div key={href} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.2 }}>
                      <Link
                        href={href}
                        className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${pathname === href ? 'bg-sky-50 text-sky-600 border border-sky-200' : 'text-ink hover:bg-white hover:text-sky-600'}`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Shop accordion */}
                <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04, duration: 0.2 }} className="mb-4">
                  <button
                    onClick={() => setMobileShopOpen(o => !o)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${pathname.startsWith('/products') ? 'bg-sky-50 text-sky-600 border border-sky-200' : 'text-ink hover:bg-white hover:text-sky-600'}`}
                  >
                    Shop K2 Products
                    <FaChevronRight size={11} className={`transition-transform duration-200 ${mobileShopOpen ? 'rotate-90' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {mobileShopOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 pt-1 pb-1">
                          {shopCategories.map(({ href, label, Icon, desc }) => (
                            <Link
                              key={href} href={href}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-ink hover:bg-white hover:text-sky-600 text-sm transition-all"
                            >
                              <div className="w-7 h-7 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                                <Icon className="text-sky-500 text-[10px]" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-medium leading-none">{label}</p>
                                <p className="text-xs text-gray-400 mt-0.5 truncate">{desc}</p>
                              </div>
                            </Link>
                          ))}
                          <Link href="/products" className="flex items-center justify-center py-2 text-xs text-sky-500 hover:text-sky-600 font-semibold transition-colors">View all &rarr;</Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="space-y-1">
                  {navLinks.slice(1).map(({ href, label }, i) => (
                    <motion.div key={href} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * (i + 2), duration: 0.2 }}>
                      <Link
                        href={href}
                        className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${pathname === href ? 'bg-sky-50 text-sky-600 border border-sky-200' : 'text-ink hover:bg-white hover:text-sky-600'}`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              {/* Bottom auth */}
              <div className="px-3 pb-6 pt-3 border-t border-sky-100 space-y-2 shrink-0">
                <Link href="/cart" className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white hover:bg-sky-50 text-ink hover:text-sky-600 text-sm font-semibold transition-all">
                  <span className="flex items-center gap-2.5"><FaShoppingCart size={13} /> Cart</span>
                  {cartCount > 0 && <span className="bg-accent text-ink text-xs font-black px-2 py-0.5 rounded-full">{cartCount}</span>}
                </Link>

                {mounted && (
                  user ? (
                    <>
                      <Link href="/profile" className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white hover:bg-sky-50 text-ink hover:text-sky-600 text-sm font-semibold transition-all">
                        <FaUser size={12} /> Profile
                      </Link>
                      {user.isAdmin && (
                        <Link href="/admin" className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white hover:bg-sky-50 text-ink hover:text-sky-600 text-sm font-semibold transition-all">
                          Admin Panel
                        </Link>
                      )}
                      <button onClick={logout} className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-ink hover:text-sky-600 hover:bg-white text-sm font-semibold transition-all text-left">
                        Sign out
                      </button>
                    </>
                  ) : (
                    null
                  )
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
