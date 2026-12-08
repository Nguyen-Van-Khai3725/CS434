import React from 'react';
import { Plus, Star, Sparkles, Flame } from 'lucide-react';
import { formatVND } from '../utils/currency';

export default function ProductCard({ product, onSelect, isPriority = false }) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="group bg-white rounded-3xl p-3 sm:p-3.5 border border-slate-200/80 shadow-xs hover:shadow-2xl hover:shadow-brand-500/12 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden"
    >
      <div>
        {/* Product Image Area */}
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 mb-3">
          <img
            src={product.HinhAnh}
            alt={product.TenSanPham}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
            loading={isPriority ? undefined : 'lazy'}
            fetchpriority={isPriority ? 'high' : undefined}
            decoding="async"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
            }}
          />

          {/* Gradient Overlay on bottom of image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Rating Badge */}
          {product.Rating && (
            <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2 py-0.8 rounded-full flex items-center gap-1 shadow-md border border-white/60">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span className="text-[11px] font-black text-slate-800">{product.Rating}</span>
            </div>
          )}

          {/* Hot Badge if high orders */}
          {product.LuotDat >= 100 && (
            <div className="absolute top-2.5 left-2.5 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
              <Flame className="w-3 h-3 fill-white" />
              Hot
            </div>
          )}

          {/* Recommendation Tag */}
          {product.LyDoGoiY && (
            <div className="absolute bottom-2 left-2 right-2 bg-gradient-to-r from-brand-600/95 to-amber-600/95 backdrop-blur-md text-white text-[10.5px] font-bold px-2.5 py-1 rounded-xl truncate shadow-md flex items-center gap-1 border border-white/20">
              <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300 shrink-0" />
              <span className="truncate">{product.LyDoGoiY}</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <h3
            className="font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-snug"
            title={product.TenSanPham}
          >
            {product.TenSanPham}
          </h3>
          <p
            className="text-[11.5px] text-slate-400 line-clamp-2 leading-relaxed min-h-[2.6rem]"
            title={product.MoTa}
          >
            {product.MoTa}
          </p>
        </div>
      </div>

      {/* Pricing & Add Button */}
      <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-100">
        <div>
          <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
            Giá chỉ từ
          </span>
          <span className="text-sm sm:text-base font-black text-brand-600 tracking-tight">
            {formatVND(product.GiaGoc)}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(product);
          }}
          className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-50 to-orange-100/60 hover:from-brand-500 hover:to-orange-500 text-brand-600 hover:text-white transition-all duration-200 flex items-center justify-center shadow-xs active:scale-90"
          title="Tùy chọn Size & Topping"
        >
          <Plus className="w-4 h-4 stroke-[2.8]" />
        </button>
      </div>

    </div>
  );
}
