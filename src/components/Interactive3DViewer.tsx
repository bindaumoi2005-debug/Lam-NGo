import React, { useEffect, useRef, useState } from 'react';
import { Compass, RotateCw, ZoomIn, ZoomOut, RefreshCw, Box, Eye } from 'lucide-react';
import { Hotspot3D } from '../data/hueData';
import { HueIllustration } from './HueIllustrations';

interface Interactive3DViewerProps {
  itemId: string;
  title: string;
  kind: 'place' | 'dish';
  image?: string;
  illustrationId?: 'tam-giang' | 'com-hen' | 'che-hue' | 'nem-lui';
  hotspots: Hotspot3D[];
}

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  itemId,
  title,
  kind,
  image,
  illustrationId,
  hotspots,
}) => {
  const [viewMode, setViewMode] = useState<'spatial' | 'model'>('spatial');
  const [rotX, setRotX] = useState<number>(kind === 'place' ? 6 : 12);
  const [rotY, setRotY] = useState<number>(-10);
  const [zoom, setZoom] = useState<number>(1);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot3D>(hotspots[0]);
  const [imageError, setImageError] = useState<boolean>(false);

  const isDraggingRef = useRef<boolean>(false);
  const startPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startRotRef = useRef<{ x: number; y: number }>({ x: 6, y: -10 });

  useEffect(() => {
    setActiveHotspot(hotspots[0]);
    setImageError(false);
    setRotX(viewMode === 'model' ? 24 : 6);
    setRotY(viewMode === 'model' ? -24 : -10);
    setZoom(1);
  }, [itemId, hotspots, viewMode]);

  useEffect(() => {
    if (!autoRotate) return;
    let frameId: number;
    let tick = 0;

    const animate = () => {
      if (!isDraggingRef.current) {
        tick += 0.015;
        if (viewMode === 'spatial') {
          setRotY(Math.sin(tick) * 14);
          setRotX(4 + Math.cos(tick * 0.7) * 4);
        } else {
          setRotY((prev) => (prev + 0.35) % 360);
        }
      }
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [autoRotate, viewMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setAutoRotate(false);
    startPosRef.current = { x: e.clientX, y: e.clientY };
    startRotRef.current = { x: rotX, y: rotY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startPosRef.current.x;
    const dy = e.clientY - startPosRef.current.y;

    if (viewMode === 'spatial') {
      const nextY = Math.max(-28, Math.min(28, startRotRef.current.y + dx * 0.22));
      const nextX = Math.max(-18, Math.min(18, startRotRef.current.x - dy * 0.18));
      setRotY(nextY);
      setRotX(nextX);
    } else {
      const nextY = startRotRef.current.y + dx * 0.45;
      const nextX = Math.max(-35, Math.min(55, startRotRef.current.x - dy * 0.3));
      setRotY(nextY);
      setRotX(nextX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleReset = () => {
    setRotX(viewMode === 'model' ? 24 : 6);
    setRotY(viewMode === 'model' ? -24 : -10);
    setZoom(1);
    setAutoRotate(true);
  };

  const renderDioramaStructure = () => {
    if (itemId === 'dai-noi') {
      return (
        <div className="relative w-64 h-64 preserve-3d">
          {/* Moat & Base Courtyard */}
          <div
            className="absolute inset-0 rounded-xl bg-[#0F6B66]/85 border-2 border-[#C58B2A]/60 shadow-2xl"
            style={{ transform: 'translateZ(0px)' }}
          />
          {/* Stone Wall Rampart */}
          <div
            className="absolute left-6 right-6 top-10 bottom-10 bg-[#786C5E] border border-[#E2D9C8]/40"
            style={{ transform: 'translateZ(18px)' }}
          />
          {/* 5-Gate Ngọ Môn Wall */}
          <div
            className="absolute left-8 right-8 top-24 h-16 bg-[#5D5347] border border-[#C58B2A]/50 flex items-end justify-around px-3 pb-1"
            style={{ transform: 'translateZ(36px)' }}
          >
            <div className="w-3 h-7 bg-[#1F1A17] rounded-t-full" />
            <div className="w-4 h-9 bg-[#9B1C2E] rounded-t-full" />
            <div className="w-5 h-11 bg-[#C58B2A] rounded-t-full" />
            <div className="w-4 h-9 bg-[#9B1C2E] rounded-t-full" />
            <div className="w-3 h-7 bg-[#1F1A17] rounded-t-full" />
          </div>
          {/* Lầu Ngũ Phụng Pavilion */}
          <div
            className="absolute left-12 right-12 top-16 h-12 bg-[#9B1C2E] border-2 border-[#C58B2A] shadow-lg flex items-center justify-center"
            style={{ transform: 'translateZ(62px)' }}
          >
            <span className="text-[11px] font-serif font-semibold text-[#FAF7F0] tracking-wide">
              Lầu Ngũ Phụng
            </span>
          </div>
          {/* Imperial Yellow Roof */}
          <div
            className="absolute left-10 right-10 top-12 h-8 bg-gradient-to-r from-[#C58B2A] via-[#EAB308] to-[#C58B2A] rounded-sm shadow-md"
            style={{ transform: 'translateZ(82px)' }}
          />
        </div>
      );
    }

    if (itemId === 'thien-mu') {
      return (
        <div className="relative w-64 h-64 preserve-3d flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#0F6B66]/85 to-[#14532D]/85 border border-[#C58B2A]/50"
            style={{ transform: 'translateZ(0px)' }}
          />
          {/* Hà Khê Hill */}
          <div
            className="w-44 h-44 rounded-full bg-[#2E5E3E] border-2 border-[#86EFAC]/30"
            style={{ transform: 'translateZ(16px)' }}
          />
          {/* 7-story Phước Duyên Tower extruded tiers */}
          {[0, 1, 2, 3, 4, 5, 6].map((tier) => {
            const size = 96 - tier * 10;
            return (
              <div
                key={tier}
                className="absolute rounded-md bg-[#9B3B2E] border border-[#EAB308]/70 shadow"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  transform: `translateZ(${28 + tier * 13}px) rotate(${tier * 12}deg)`,
                }}
              />
            );
          })}
          <div
            className="absolute w-5 h-5 rounded-full bg-[#EAB308] shadow-lg"
            style={{ transform: 'translateZ(126px)' }}
          />
        </div>
      );
    }

    if (itemId === 'lang-khai-dinh') {
      return (
        <div className="relative w-64 h-64 preserve-3d">
          <div
            className="absolute inset-0 rounded-xl bg-[#2B332C] border border-[#C58B2A]/40"
            style={{ transform: 'translateZ(0px)' }}
          />
          {/* 4 Rising Stone Terraces */}
          {[0, 1, 2, 3].map((step) => (
            <div
              key={step}
              className="absolute bg-[#52525B] border border-[#D4D4D8]/30 shadow-md"
              style={{
                left: `${16 + step * 10}px`,
                right: `${16 + step * 10}px`,
                top: `${16 + step * 8}px`,
                bottom: `${20 + step * 14}px`,
                transform: `translateZ(${14 + step * 18}px)`,
              }}
            />
          ))}
          {/* Cung Thiên Định Crown */}
          <div
            className="absolute left-16 right-16 top-12 h-16 bg-[#27272A] border-2 border-[#C58B2A] flex items-center justify-center"
            style={{ transform: 'translateZ(92px)' }}
          >
            <span className="text-[11px] font-serif text-[#FDE68A]">Cung Thiên Định</span>
          </div>
        </div>
      );
    }

    if (itemId === 'truong-tien') {
      return (
        <div className="relative w-64 h-64 preserve-3d">
          {/* Perfume River */}
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#0C4A6E] via-[#0F6B66] to-[#0C4A6E] border border-[#FDE68A]/40"
            style={{ transform: 'translateZ(0px)' }}
          />
          {/* Bridge Deck */}
          <div
            className="absolute left-3 right-3 top-24 h-14 bg-[#E2D9C8] border-y-2 border-[#C58B2A]"
            style={{ transform: 'translateZ(28px)' }}
          />
          {/* 3 Visible Gothic Arches */}
          <div
            className="absolute left-4 right-4 top-20 h-20 flex items-center justify-between px-2"
            style={{ transform: 'translateZ(56px)' }}
          >
            {[0, 1, 2].map((arch) => (
              <div
                key={arch}
                className="w-16 h-12 rounded-t-full border-4 border-[#FDE68A] border-b-0 bg-[#FDE68A]/10"
              />
            ))}
          </div>
        </div>
      );
    }

    if (itemId === 'tam-giang') {
      return (
        <div className="relative w-64 h-64 preserve-3d">
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#115E59] border border-[#F5B882]/60"
            style={{ transform: 'translateZ(0px)' }}
          />
          {/* Nhà Chồ Platform */}
          <div
            className="absolute left-16 top-14 w-32 h-28 bg-[#78492A] border border-[#F5B882]/60 shadow-lg"
            style={{ transform: 'translateZ(34px)' }}
          />
          <div
            className="absolute left-14 top-12 w-36 h-20 bg-[#4A271B] border-2 border-[#C58B2A] flex items-center justify-center"
            style={{ transform: 'translateZ(64px)' }}
          >
            <span className="text-[11px] font-serif text-[#FAF7F0]">Nhà Chồ Đầm Chuồn</span>
          </div>
          {/* Wooden Sampan */}
          <div
            className="absolute left-10 bottom-10 w-24 h-8 rounded-full bg-[#3E2318] border border-[#EAB308]/60"
            style={{ transform: 'translateZ(20px) rotate(-14deg)' }}
          />
        </div>
      );
    }

    // Culinary 3D Plinth & Dish Diorama
    return (
      <div className="relative w-64 h-64 preserve-3d flex items-center justify-center">
        {/* Bamboo Tray */}
        <div
          className="absolute w-56 h-56 rounded-full bg-[#B9854C] border-4 border-[#7C4E24] shadow-xl"
          style={{ transform: 'translateZ(0px)' }}
        />
        {/* Ceramic Bowl / Plate */}
        <div
          className="absolute w-40 h-40 rounded-full bg-[#FAF7F0] border-4 border-[#9B1C2E] shadow-lg"
          style={{ transform: 'translateZ(24px)' }}
        />
        {/* Rich Dish Layer */}
        <div
          className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#C2410C] via-[#DC2626] to-[#D97706] border-2 border-[#FDE68A]"
          style={{ transform: 'translateZ(42px)' }}
        />
        {/* Garnish Layer */}
        <div
          className="absolute w-20 h-20 rounded-full bg-[#15803D]/85 border border-[#86EFAC] flex items-center justify-center text-center p-2 shadow"
          style={{ transform: 'translateZ(62px)' }}
        >
          <span className="text-[11px] font-semibold text-white leading-tight">{title}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-[#E2D9C8] bg-[#1F1A17] text-[#FAF7F0] overflow-hidden">
      {/* Top 3D Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#2B2420] border-b border-white/10">
        <div className="flex items-center gap-1.5 bg-black/30 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('spatial')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'spatial'
                ? 'bg-[#9B1C2E] text-white'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Toàn cảnh 3D
          </button>
          <button
            type="button"
            onClick={() => setViewMode('model')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'model'
                ? 'bg-[#9B1C2E] text-white'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            Mô hình 3D
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            title={autoRotate ? 'Tạm dừng xoay' : 'Tự động xoay'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoRotate
                ? 'bg-[#C58B2A]/20 border-[#C58B2A] text-[#FDE68A]'
                : 'bg-white/5 border-white/15 text-stone-300 hover:text-white'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">{autoRotate ? 'Đang xoay' : 'Tự xoay'}</span>
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Thu nhỏ 3D"
            className="p-1.5 rounded-md bg-white/5 border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))))}
            aria-label="Phóng to 3D"
            className="p-1.5 rounded-md bg-white/5 border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Đặt lại góc nhìn 3D"
            className="p-1.5 rounded-md bg-white/5 border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Interactive Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-72 sm:h-88 w-full perspective-stage select-none cursor-grab active:cursor-grabbing overflow-hidden bg-[radial-gradient(circle_at_center,#3B312B_0%,#1A1512_100%)] flex items-center justify-center touch-none"
      >
        {/* Subtle 3D Grid Floor */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(250,247,240,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,247,240,0.16) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Drag Instruction Pill (Clean functional HUD) */}
        <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 text-[11px] text-stone-200 pointer-events-none">
          <Compass className="w-3.5 h-3.5 text-[#EAB308]" />
          <span>Kéo chuột hoặc chạm để xoay góc nhìn 3D</span>
          <span className="font-mono tabular-nums text-stone-400">· {Math.round(zoom * 100)}%</span>
        </div>

        {/* Transformed 3D Scene */}
        <div
          className="preserve-3d transition-transform duration-75 ease-out flex items-center justify-center"
          style={{
            transform: `scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {viewMode === 'spatial' ? (
            <div className="relative w-[300px] sm:w-[460px] aspect-[4/3] rounded-lg overflow-visible preserve-3d shadow-2xl">
              {/* Main Scene Plane */}
              <div
                className="w-full h-full rounded-lg overflow-hidden border border-[#C58B2A]/40 shadow-2xl bg-[#2B2420]"
                style={{ transform: 'translateZ(0px)' }}
              >
                {image && !imageError ? (
                  <img
                    src={image}
                    alt={title}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <HueIllustration type={illustrationId || 'fallback'} title={title} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />
              </div>

              {/* Interactive 3D Floating Hotspots */}
              {hotspots.map((spot, idx) => {
                const isSelected = activeHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setActiveHotspot(spot)}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                      transform: `translate(-50%, -50%) translateZ(${spot.depthZ}px)`,
                    }}
                    className={`absolute z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium shadow-lg transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#9B1C2E] text-white ring-2 ring-[#FDE68A]'
                        : 'bg-[#1F1A17]/88 text-[#FAF7F0] border border-white/25 hover:bg-[#9B1C2E]'
                    }`}
                  >
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-[#FDE68A]">
                      0{idx + 1}
                    </span>
                    <span>{spot.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            renderDioramaStructure()
          )}
        </div>
      </div>

      {/* Selected Hotspot Insight Bar */}
      <div className="px-4 py-3 bg-[#26201C] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#EAB308]">
            Điểm nhấn 3D đang chọn: {activeHotspot?.label}
          </p>
          <p className="text-sm text-stone-200 leading-relaxed mt-0.5">
            {activeHotspot?.description}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {hotspots.map((spot, idx) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveHotspot(spot)}
              className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                activeHotspot?.id === spot.id
                  ? 'bg-[#9B1C2E] text-white'
                  : 'bg-white/10 text-stone-300 hover:bg-white/20'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
