import React, { useState } from 'react';
import {
  Compass,
  MapPin,
  Utensils,
  ArrowUpRight,
  Clock,
  BookOpen,
} from 'lucide-react';
import { DISHES, HERO_IMAGE, PLACES, PlaceItem, DishItem } from './data/hueData';
import { Header } from './components/Header';
import { DetailModal, ModalTarget } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';
import { HueIllustration } from './components/HueIllustrations';

export default function App() {
  const [selectedPlaceFilter, setSelectedPlaceFilter] = useState<string>('all');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPlaces =
    selectedPlaceFilter === 'all'
      ? PLACES
      : PLACES.filter((place) => place.id === selectedPlaceFilter);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlaceFromNav = (placeId: string) => {
    setSelectedPlaceFilter(placeId);
    scrollToSection('kham-pha');
  };

  const handleOpenDishById = (dishId: string) => {
    const found = DISHES.find((d) => d.id === dishId);
    if (found) {
      setModalTarget({ type: 'dish', item: found });
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderCardMedia = (
    id: string,
    title: string,
    image?: string,
    illustrationId?: 'tam-giang' | 'com-hen' | 'che-hue' | 'nem-lui'
  ) => {
    if (image && !failedImages[id]) {
      return (
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => markImageFailed(id)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      );
    }
    return (
      <HueIllustration
        type={illustrationId || 'fallback'}
        title={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#1F1A17]">
      <Header
        onSelectPlaceNav={handleSelectPlaceFromNav}
        onStartJourney={() => scrollToSection('kham-pha')}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-[#E2D9C8] bg-[#FAF7F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Intro */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9B1C2E]">
                  Thừa Thiên Huế · Miền Trung Việt Nam
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1F1A17] leading-[1.15] text-balance">
                  Khám phá Cố Đô Huế — Dòng chảy Di sản &amp; Tinh hoa Ẩm thực
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#4E443C] max-w-xl">
                  Hành trình tương tác dành cho học sinh và du khách yêu văn hóa Việt Nam: dạo bước qua Hoàng Thành cổ kính, xoay góc nhìn 3D từng danh thắng và tìm hiểu bí quyết nấu những món đặc sản trứ danh bên dòng sông Hương.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('kham-pha')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#9B1C2E] text-white text-sm sm:text-base font-medium hover:bg-[#7F1524] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Bắt đầu hành trình</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('tro-choi')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D4C8B4] bg-white text-[#1F1A17] text-sm sm:text-base font-medium hover:border-[#9B1C2E] hover:text-[#9B1C2E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Thử tài Thổ địa</span>
                  </button>
                </div>
              </div>

              {/* Right Focal Hero Photography */}
              <div className="lg:col-span-6">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#E2D9C8] bg-[#EFE9DC]">
                  {!failedImages['hero-citadel'] ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Ngọ Môn Đại Nội Huế lúc bình minh bên hồ sen"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed('hero-citadel')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HueIllustration type="fallback" title="Đại Nội Huế — Ngọ Môn" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                    <p className="text-xs font-medium text-[#FDE68A]">
                      Ngọ Môn · Quần thể Di tích Cố đô Huế
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-semibold mt-1">
                      Di sản Văn hóa Thế giới được UNESCO công nhận từ năm 1993
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Regional Strip below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#E2D9C8] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="font-mono text-2xl font-bold text-[#9B1C2E] tabular-nums">05</p>
                <p className="text-sm font-semibold text-[#1F1A17] mt-1">Địa danh tiêu biểu</p>
                <p className="text-xs text-[#6B5E53] mt-0.5">
                  Từ Hoàng Thành, Thiên Mụ đến Phá Tam Giang
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#0F6B66] tabular-nums">05</p>
                <p className="text-sm font-semibold text-[#1F1A17] mt-1">Đặc sản trứ danh</p>
                <p className="text-xs text-[#6B5E53] mt-0.5">
                  Kèm công thức đơn giản và quán ngon địa phương
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#C58B2A] tabular-nums">3D</p>
                <p className="text-sm font-semibold text-[#1F1A17] mt-1">Tham quan tương tác</p>
                <p className="text-xs text-[#6B5E53] mt-0.5">
                  Xoay góc nhìn 3D và mô hình kiến trúc trực quan
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#1F1A17] tabular-nums">100%</p>
                <p className="text-sm font-semibold text-[#1F1A17] mt-1">Gợi ý cho học sinh</p>
                <p className="text-xs text-[#6B5E53] mt-0.5">
                  Thông tin vé ưu đãi và trò chơi đố vui kiến thức
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Khu vực Khám phá (Tương tác chính) */}
        <section id="kham-pha" className="py-16 sm:py-20 bg-[#FAF7F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9B1C2E]">
                  Khu vực Khám phá · Lọc tương tác
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A17] mt-2 text-balance">
                  Những điểm đến làm nên hồn cốt xứ Huế
                </h2>
                <p className="text-[15px] text-[#4E443C] mt-2.5 leading-relaxed">
                  Chọn từng địa danh bên dưới để lọc nhanh, hoặc nhấn vào nút xem chi tiết để mở góc nhìn 3D cùng câu chuyện lịch sử.
                </p>
              </div>

              {/* Interactive Segmented Filter Bar */}
              <div
                role="tablist"
                aria-label="Lọc theo địa điểm tại Huế"
                className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EFE9DC] border border-[#E2D9C8]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedPlaceFilter === 'all'}
                  onClick={() => setSelectedPlaceFilter('all')}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedPlaceFilter === 'all'
                      ? 'bg-[#9B1C2E] text-white shadow-xs'
                      : 'text-[#4E443C] hover:text-[#1F1A17]'
                  }`}
                >
                  Tất cả ({PLACES.length})
                </button>
                {PLACES.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedPlaceFilter === place.id}
                    onClick={() => setSelectedPlaceFilter(place.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedPlaceFilter === place.id
                        ? 'bg-[#9B1C2E] text-white shadow-xs'
                        : 'text-[#4E443C] hover:text-[#1F1A17]'
                    }`}
                  >
                    {place.shortName}
                  </button>
                ))}
              </div>
            </div>

            {/* Places Grid */}
            <div
              className={`grid gap-6 ${
                filteredPlaces.length === 1
                  ? 'grid-cols-1 max-w-3xl mx-auto'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredPlaces.map((place: PlaceItem) => (
                <article
                  key={place.id}
                  className="group flex flex-col rounded-2xl bg-white border border-[#E2D9C8] overflow-hidden transition-shadow hover:shadow-md"
                >
                  {/* Card Media */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE9DC]">
                    {renderCardMedia(place.id, place.name, place.image, place.illustrationId)}
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      {/* Unboxed Metadata with typographic separator */}
                      <div className="flex items-center gap-2 text-xs text-[#6B5E53]">
                        <span>{place.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{place.category}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1A17] leading-snug">
                        {place.name}
                      </h3>

                      <p className="text-sm text-[#4E443C] leading-relaxed">
                        {place.shortDesc}
                      </p>

                      {/* Structured Mandatory Info */}
                      <div className="pt-3 border-t border-[#E2D9C8] space-y-2.5 text-sm">
                        <div className="flex items-start gap-2.5">
                          <Compass className="w-4 h-4 text-[#9B1C2E] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-[#1F1A17]">
                              Điểm tham quan nổi bật:{' '}
                            </span>
                            <span className="text-[#4E443C]">{place.highlightSight}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Utensils className="w-4 h-4 text-[#0F6B66] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-[#1F1A17]">
                              Đặc sản nhất định phải thử:{' '}
                            </span>
                            <span className="text-[#4E443C]">{place.mustTryDish}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#6B5E53] tabular-nums">
                        {place.openingHours}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalTarget({ type: 'place', item: place })}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium hover:bg-[#7F1524] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Xem chi tiết</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Góc Ẩm thực đặc sắc */}
        <section
          id="am-thuc"
          className="py-16 sm:py-24 bg-white border-t border-[#E2D9C8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0F6B66]">
                Góc Ẩm thực Đặc sắc · Hương vị Cố Đô
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1A17] mt-2 text-balance">
                Ăn gì và ăn ở đâu khi đến Huế?
              </h2>
              <p className="text-[15px] text-[#4E443C] mt-3 leading-relaxed">
                Từ món nước trứ danh đến những chén bánh nhỏ xinh hay ly chè hẻm ngọt lành, mỗi món ăn Huế là một câu chuyện văn hóa kèm gợi ý quán ngon địa phương và công thức tự làm đơn giản.
              </p>
            </div>

            {/* Asymmetric Curated Culinary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {DISHES.map((dish: DishItem, index: number) => {
                // First 2 marquee dishes span 3 cols on lg, remaining 3 dishes span 2 cols on lg
                const colSpanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                const firstSpot = dish.localSpots[0];

                return (
                  <article
                    key={dish.id}
                    className={`group flex flex-col rounded-2xl bg-[#FAF7F0] border border-[#E2D9C8] overflow-hidden transition-shadow hover:shadow-md ${colSpanClass}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE9DC]">
                      {renderCardMedia(dish.id, dish.name, dish.image, dish.illustrationId)}
                    </div>

                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs text-[#6B5E53]">
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-medium text-[#9B1C2E]">
                            {dish.priceRange}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1A17]">
                          {dish.name}
                        </h3>

                        <p className="text-sm text-[#4E443C] leading-relaxed">
                          {dish.shortDesc}
                        </p>

                        {/* Local Eatery Highlight */}
                        {firstSpot && (
                          <div className="pt-3 border-t border-[#E2D9C8] space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F6B66]">
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span>Địa điểm gợi ý: {firstSpot.name}</span>
                            </div>
                            <p className="text-xs text-[#4E443C]">{firstSpot.address}</p>
                            <div className="flex items-center gap-1.5 text-xs text-[#6B5E53] tabular-nums">
                              <Clock className="w-3 h-3 shrink-0" />
                              <span>{firstSpot.hours}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#6B5E53] truncate">{dish.origin}</span>
                        <button
                          type="button"
                          onClick={() => setModalTarget({ type: 'dish', item: dish })}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#9B1C2E] text-[#9B1C2E] bg-white text-sm font-medium hover:bg-[#9B1C2E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Xem chi tiết</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mini-game Thử tài Thổ địa */}
        <QuizSection />
      </main>

      {/* Quiet Editorial Student Project Footer */}
      <footer className="bg-[#1F1A17] text-[#E2D9C8] border-t border-[#382F29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 space-y-3">
              <p className="font-serif text-xl font-bold text-[#FAF7F0]">Cố Đô Huế</p>
              <p className="text-sm text-[#C9BFB0] leading-relaxed max-w-md">
                Dự án học tập của học sinh với chủ đề &ldquo;Khám phá Du lịch và Ẩm thực tỉnh Thừa Thiên Huế tại Việt Nam&rdquo;, góp phần lan tỏa niềm tự hào về di sản văn hóa dân tộc.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-[#FDE68A] pt-1">
                <BookOpen className="w-4 h-4" />
                <span>Tài liệu tham khảo học tập · Lịch sử, Địa lý &amp; Tin học</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-semibold text-[#FAF7F0]">Điều hướng nhanh</p>
              <ul className="space-y-2 text-[#C9BFB0]">
                <li>
                  <a href="#kham-pha" className="hover:text-[#FDE68A] transition-colors">
                    Khám phá địa danh
                  </a>
                </li>
                <li>
                  <a href="#am-thuc" className="hover:text-[#FDE68A] transition-colors">
                    Góc Ẩm thực đặc sắc
                  </a>
                </li>
                <li>
                  <a href="#tro-choi" className="hover:text-[#FDE68A] transition-colors">
                    Mini-game Thử tài Thổ địa
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-semibold text-[#FAF7F0]">Thông tin dự án</p>
              <p className="text-[#C9BFB0] leading-relaxed">
                Thực hiện bởi nhóm học sinh yêu di sản Việt Nam · Năm học 2025 – 2026.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C9182]">
            <p>© 2026 Dự án học tập Khám phá Cố Đô Huế</p>
            <p>Thiết kế tương tác dành cho học sinh &amp; du khách</p>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      <DetailModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onOpenDishById={handleOpenDishById}
      />
    </div>
  );
}
