import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../utils/router';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About & Contact', route: '/about' },
  { label: 'Order', route: '/order' },
  { label: 'Gallery', route: '/gallery' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHomeHero = currentRoute === '/';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (route: AppRoute, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const useLightHeroNav = isHomeHero && !scrolled;

  return (
    <header
      className={`${
        isHomeHero
          ? scrolled
            ? 'fixed top-0 inset-x-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E8D7B9] transition-colors duration-200'
            : 'md:absolute md:top-0 md:inset-x-0 relative z-40 bg-[#FAF7F0] md:bg-transparent border-b border-[#E8D7B9] md:border-b-0'
          : 'sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E8D7B9]'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-5 py-3 md:px-12 md:py-5">
        {/* Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick('/', e)}
          className="group inline-flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF7F0] rounded-sm shrink-0"
        >
          <span className="font-cursive text-[2rem] md:text-[2.35rem] leading-[0.95] text-[#282525] whitespace-nowrap">
            Ever After
          </span>
          <span className="mt-1 h-[1px] w-24 bg-[#B76E79]/75" aria-hidden="true" />
          <span className="mt-1 font-serif text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#964E59] whitespace-nowrap">
            CAKE ATELIER
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => handleLinkClick(item.route, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[15px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79] rounded-sm ${
                  useLightHeroNav
                    ? isActive
                      ? 'text-white drop-shadow-[0_1px_6px_rgba(40,37,37,0.75)]'
                      : 'text-white/95 hover:text-white drop-shadow-[0_1px_6px_rgba(40,37,37,0.75)]'
                    : isActive
                      ? 'text-[#282525]'
                      : 'text-[#6F5F51] hover:text-[#282525]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                    useLightHeroNav ? 'bg-white' : 'bg-[#B76E79]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D7B9] bg-white text-[#282525] transition-colors hover:border-[#B76E79] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B76E79]"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#E8D7B9] bg-[#FAF7F0] px-6 py-5 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleLinkClick(item.route, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8D7B9]/40 text-[#282525]'
                      : 'text-[#282525]/85 hover:bg-[#E8D7B9]/25'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#964E59]">Current</span>
                  )}
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#E8D7B9]">
              <a
                href="#/order"
                onClick={(e) => handleLinkClick('/order', e)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#282525] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3d3838]"
              >
                Start Your Order
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
