import React from 'react';
import { Plus, Star } from 'lucide-react';
import { formatVND } from '../utils/currency';

export default function ProductCard({ product, onSelect }) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="group bg-white rounded-3xl p-3 border border-orange-100/80 shadow-sm hover:shadow-xl hover:shadow-brand-500/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Product Image */}
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-orange-50 mb-3.5">
          <img
            src={product.HinhAnh}
            alt={product.TenSanPham}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.Rating && (
            <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-gray-800">{product.Rating}</span>
            </div>
          )}
          {product.LyDoGoiY && (
            <div className="absolute bottom-2 left-2 right-2 bg-gradient-to-r from-brand-600/90 to-amber-600/90 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-xl truncate shadow">
              ✨ {product.LyDoGoiY}
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1 mb-1 text-base">
          {product.TenSanPham}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
          {product.MoTa}
        </p>
      </div>

      {/* Price & Action Button */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <div>
          <span className="text-xs text-gray-400 block font-medium">Giá chỉ từ</span>
          <span className="text-base font-extrabold text-brand-600">
            {formatVND(product.GiaGoc)}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(product);
          }}
          className="w-9 h-9 rounded-2xl bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white transition-all duration-200 flex items-center justify-center shadow-sm"
          title="Tùy chọn Size & Topping"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
