import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConnect: () => void;
}

const NAV_ITEMS = [
  { label: 'Opportunity', href: '#opportunity' },
  { label: 'Growth Engine', href: '#growth-engine' },
  { label: 'Corporate', href: '#corporate' },
  { label: 'Christmas', href: '#christmas' },
  { label: 'Roadmap', href: '#roadmap' },
];

export function Navbar({ onOpenConnect }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-50 w-full">
      {/* Strict 3-zone Top Bar Contract separated by gap-8 */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-display text-2xl font-bold tracking-tight text-[#160E0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87D3B]"
        >
          ESC.
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Strategy Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A362B]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#160E0A] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C87D3B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C87D3B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConnect}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#160E0A] px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF8F3] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#342219] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D3B]"
          >
            Discuss Strategy
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1F1510] hover:bg-[#1F1510]/5 md:hidden focus-visible:outline-2 focus-visible:outline-[#B8743B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F1510]/10 bg-[#FAF6F0]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#221712] hover:bg-[#E7DDD0]/50"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConnect();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#1F1510] px-4 py-2.5 text-sm font-semibold text-[#FAF6F0]"
            >
              Discuss Strategy
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
