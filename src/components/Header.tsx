import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AppView, UserProfile } from '../types';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  cartCount: number;
  onOpenCart: () => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
}

export function Header({
  activeView,
  onNavigate,
  cartCount,
  onOpenCart,
  user,
  onOpenAuth,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const accountLabel = user ? user.displayName.split(' ')[0] || 'Account' : 'Sign In';

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E4E7]">
      <div className="mx-auto max-w-[1200px] px-6 h-16 flex items-center justify-between gap-8">
        <button
          onClick={() => handleNav('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C3A]"
        >
          Fieldnote
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <button
            onClick={() => handleNav('home')}
            className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#18181B] hover:underline underline-offset-8 decoration-[#0F4C3A] ${
              activeView === 'home' || activeView === 'course'
                ? 'text-[#18181B] underline'
                : ''
            }`}
          >
            Courses
          </button>
          <button
            onClick={() => handleNav('learning')}
            className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#18181B] hover:underline underline-offset-8 decoration-[#0F4C3A] ${
              activeView === 'learning' ? 'text-[#18181B] underline' : ''
            }`}
          >
            My Learning
          </button>
          <button
            onClick={() => handleNav('manage')}
            className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#18181B] hover:underline underline-offset-8 decoration-[#0F4C3A] ${
              activeView === 'manage' ? 'text-[#18181B] underline' : ''
            }`}
          >
            Manage
          </button>
          <button
            onClick={onOpenAuth}
            className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#18181B] hover:underline underline-offset-8 decoration-[#0F4C3A] max-w-[140px] truncate"
          >
            {accountLabel}
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E4E7] bg-white px-6 py-4 flex flex-col gap-1">
          <button
            onClick={() => handleNav('home')}
            className="text-left py-2.5 text-sm font-medium text-[#18181B] cursor-pointer"
          >
            Courses
          </button>
          <button
            onClick={() => handleNav('learning')}
            className="text-left py-2.5 text-sm font-medium text-[#18181B] cursor-pointer"
          >
            My Learning
          </button>
          <button
            onClick={() => handleNav('manage')}
            className="text-left py-2.5 text-sm font-medium text-[#18181B] cursor-pointer"
          >
            Manage
          </button>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenAuth();
            }}
            className="text-left py-2.5 text-sm font-medium text-[#52525B] cursor-pointer"
          >
            {accountLabel}
          </button>
        </div>
      )}
    </header>
  );
}
