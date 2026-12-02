import React, { useEffect } from 'react';
import { X, Clock, Ticket, Sun, Utensils, MapPin, Lightbulb, ChefHat } from 'lucide-react';
import { DishItem, PlaceItem } from '../data/hueData';
import { Interactive3DViewer } from './Interactive3DViewer';

export type ModalTarget =
  | { type: 'place'; item: PlaceItem }
  | { type: 'dish'; item: DishItem }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
  onOpenDishById: (dishId: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  target,
  onClose,
  onOpenDishById,
}) => {
  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF7F0] text-[#1F1A17] border border-[#E2D9C8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E2D9C8]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6B5E53] truncate">
              {target.type === 'place'
                ? `${target.item.region} · ${target.item.category}`
                : `${target.item.origin} · ${target.item.category}`}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1A17] truncate">
              {target.item.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2D9C8] bg-white text-[#1F1A17] hover:bg-[#9B1C2E] hover:text-white hover:border-[#9B1C2E] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Interactive 3D Tour / Dish Diorama */}
          <Interactive3DViewer
            itemId={target.item.id}
            title={target.item.name}
            kind={target.type}
            image={target.item.image}
            illustrationId={target.item.illustrationId}
            hotspots={target.item.hotspots3D}
          />

          {target.type === 'place' ? (
            <>
              {/* Quick Travel Reference Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E2D9C8]">
                <div className="py-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B5E53]">
                    <Clock className="w-4 h-4 text-[#9B1C2E]" />
                    <span>Giờ mở cửa</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#1F1A17]">
                    {target.item.openingHours}
                  </p>
                </div>
                <div className="py-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B5E53]">
                    <Ticket className="w-4 h-4 text-[#9B1C2E]" />
                    <span>Giá vé tham khảo</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#1F1A17] tabular-nums">
                    {target.item.ticketPrice}
                  </p>
                </div>
                <div className="py-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B5E53]">
                    <Sun className="w-4 h-4 text-[#C58B2A]" />
                    <span>Thời điểm lý tưởng</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#1F1A17]">
                    {target.item.bestTime}
                  </p>
                </div>
              </div>

              {/* History & Culture Prose */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-[#E2D9C8]">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#1F1A17]">
                    Lịch sử &amp; Giá trị Văn hóa
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3A312B] first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#9B1C2E] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
                    {target.item.historyCulture}
                  </p>
                  <div className="pt-2">
                    <h4 className="font-serif text-base font-semibold text-[#1F1A17] mb-1.5">
                      Dấu ấn kiến trúc nổi bật
                    </h4>
                    <p className="text-[15px] leading-relaxed text-[#4E443C]">
                      {target.item.architectureHighlight}
                    </p>
                  </div>
                </div>

                {/* Travel Tips & Paired Cuisine */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-xl bg-[#EFE9DC] p-5 border border-[#E2D9C8]">
                    <div className="flex items-center gap-2 font-serif text-base font-bold text-[#1F1A17] mb-3">
                      <Lightbulb className="w-4 h-4 text-[#C58B2A]" />
                      <span>Mẹo đi du lịch dành cho bạn</span>
                    </div>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#3A312B]">
                      {target.item.travelTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#9B1C2E] mt-1 tabular-nums">
                            0{index + 1}.
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-5 border border-[#E2D9C8] flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#0F6B66]">
                      <Utensils className="w-4 h-4" />
                      <span>Đặc sản gợi ý gần địa điểm này</span>
                    </div>
                    <p className="font-serif text-lg font-bold text-[#1F1A17]">
                      {target.item.mustTryDish}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenDishById(target.item.mustTryDishId)}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#9B1C2E] text-white text-sm font-medium hover:bg-[#7F1524] transition-colors cursor-pointer"
                    >
                      Khám phá món ăn &amp; cách làm
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Flavor Profile & How to Enjoy */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-[#E2D9C8]">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F1A17] mb-2">
                      Hương vị đặc trưng
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3A312B] first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#9B1C2E] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
                      {target.item.flavorDescription}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <ChefHat className="w-5 h-5 text-[#9B1C2E]" />
                      <h3 className="font-serif text-xl font-bold text-[#1F1A17]">
                        Hướng dẫn cách làm đơn giản nhất
                      </h3>
                    </div>
                    <ol className="space-y-3">
                      {target.item.simpleRecipe.map((step, index) => (
                        <li
                          key={index}
                          className="rounded-lg bg-white p-3.5 border border-[#E2D9C8] text-sm leading-relaxed text-[#3A312B]"
                        >
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-xl bg-[#EFE9DC] p-5 border border-[#E2D9C8] space-y-3">
                    <h3 className="font-serif text-lg font-bold text-[#1F1A17]">
                      Cách thưởng thức đúng điệu Huế
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3A312B]">
                      {target.item.howToEnjoy}
                    </p>
                    <p className="text-xs font-medium text-[#6B5E53] pt-1 tabular-nums">
                      Giá tham khảo: {target.item.priceRange}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-5 border border-[#E2D9C8] space-y-3">
                    <div className="flex items-center gap-2 font-serif text-base font-bold text-[#1F1A17]">
                      <MapPin className="w-4 h-4 text-[#9B1C2E]" />
                      <span>Địa điểm thưởng thức tại Huế</span>
                    </div>
                    <div className="divide-y divide-[#E2D9C8]">
                      {target.item.localSpots.map((spot, index) => (
                        <div key={index} className="py-2.5 first:pt-0 last:pb-0">
                          <p className="text-sm font-semibold text-[#1F1A17]">{spot.name}</p>
                          <p className="text-xs text-[#6B5E53] mt-0.5">{spot.address}</p>
                          <p className="text-xs text-[#0F6B66] mt-0.5 tabular-nums">
                            {spot.hours} · {spot.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FAF7F0] p-5 border border-[#E2D9C8]">
                    <div className="flex items-center gap-2 font-serif text-base font-bold text-[#1F1A17] mb-2">
                      <Lightbulb className="w-4 h-4 text-[#C58B2A]" />
                      <span>Mẹo nhỏ cho du khách</span>
                    </div>
                    <ul className="space-y-2 text-sm text-[#3A312B]">
                      {target.item.travelTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#9B1C2E] mt-1">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
