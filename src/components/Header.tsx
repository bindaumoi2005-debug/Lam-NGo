import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onSelectPlaceNav: (placeId: string) => void;
  onStartJourney: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectPlaceNav,
  onStartJourney,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePlaceClick = (placeId: string) => {
    setMobileMenuOpen(false);
    onSelectPlaceNav(placeId);
  };

  const handleAnchorClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E2D9C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title (single line) */}
        <a
          href="#top"
          className="font-serif text-xl font-bold tracking-tight text-[#1F1A17] hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0"
        >
          Cố Đô Huế
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4E443C]"
        >
          <button
            type="button"
            onClick={() => handlePlaceClick('dai-noi')}
            className="hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đại Nội
          </button>
          <button
            type="button"
            onClick={() => handlePlaceClick('thien-mu')}
            className="hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Thiên Mụ
          </button>
          <button
            type="button"
            onClick={() => handlePlaceClick('lang-khai-dinh')}
            className="hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lăng Khải Định
          </button>
          <a
            href="#am-thuc"
            className="hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0"
          >
            Ẩm thực
          </a>
          <a
            href="#tro-choi"
            className="hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0"
          >
            Trò chơi đố vui
          </a>
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartJourney();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium hover:bg-[#7F1524] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bắt đầu hành trình
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2D9C8] bg-white text-[#1F1A17] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F0] border-b border-[#E2D9C8] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handlePlaceClick('dai-noi')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#EFE9DC]"
          >
            Đại Nội Huế
          </button>
          <button
            type="button"
            onClick={() => handlePlaceClick('thien-mu')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#EFE9DC]"
          >
            Chùa Thiên Mụ
          </button>
          <button
            type="button"
            onClick={() => handlePlaceClick('lang-khai-dinh')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#EFE9DC]"
          >
            Lăng Khải Định
          </button>
          <a
            href="#am-thuc"
            onClick={handleAnchorClick}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#EFE9DC]"
          >
            Góc Ẩm thực đặc sắc
          </a>
          <a
            href="#tro-choi"
            onClick={handleAnchorClick}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#EFE9DC]"
          >
            Trò chơi đố vui
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartJourney();
            }}
            className="w-full mt-2 px-4 py-2.5 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium"
          >
            Bắt đầu hành trình
          </button>
        </div>
      )}
    </header>
  );
};
