import React, { useState, useMemo, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag, Check, Sparkles } from 'lucide-react';
import { formatVND } from '../utils/currency';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const sizes = useMemo(() => product.Sizes || product.KichThuoc || [], [product]);
  const optionGroups = useMemo(() => product.OptionGroups || product.NhomTuyChon || [], [product]);

  // State: selected size (defaults to first size or null)
  const [selectedSize, setSelectedSize] = useState(sizes.length > 0 ? sizes[0] : null);

  // State: selected options map: { groupId: [optId1, optId2] }
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const initial = {};
    optionGroups.forEach(g => {
      const opts = g.Options || g.TuyChon || [];
      if (g.BatBuocChon && opts.length > 0) {
        initial[g.MaNhomTuyChon] = [opts[0]];
      } else {
        initial[g.MaNhomTuyChon] = [];
      }
    });
    return initial;
  });

  // Tự động đồng bộ size khi dữ liệu API nạp xong
  useEffect(() => {
    if (sizes.length > 0 && (!selectedSize || !sizes.some(s => s.MaKichThuoc === selectedSize.MaKichThuoc))) {
      setSelectedSize(sizes[0]);
    }
  }, [sizes]);

  // Tự động đồng bộ các nhóm tùy chọn bắt buộc
  useEffect(() => {
    if (optionGroups.length > 0) {
      setSelectedOptions(prev => {
        const next = { ...prev };
        optionGroups.forEach(g => {
          const opts = g.Options || g.TuyChon || [];
          if (!next[g.MaNhomTuyChon] || next[g.MaNhomTuyChon].length === 0) {
            if (g.BatBuocChon && opts.length > 0) {
              next[g.MaNhomTuyChon] = [opts[0]];
            } else if (!next[g.MaNhomTuyChon]) {
              next[g.MaNhomTuyChon] = [];
            }
          }
        });
        return next;
      });
    }
  }, [optionGroups]);

  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  // Handle Option Toggle
  const handleToggleOption = (group, option) => {
    setSelectedOptions(prev => {
      const current = prev[group.MaNhomTuyChon] || [];
      const exists = current.some(o => o.MaTuyChon === option.MaTuyChon);

      if (group.BatBuocChon || group.SoLuongToiDa === 1) {
        return { ...prev, [group.MaNhomTuyChon]: [option] };
      }

      if (exists) {
        return {
          ...prev,
          [group.MaNhomTuyChon]: current.filter(o => o.MaTuyChon !== option.MaTuyChon)
        };
      } else {
        const max = group.SoLuongToiDa || 99;
        if (current.length >= max) return prev;
        return {
          ...prev,
          [group.MaNhomTuyChon]: [...current, option]
        };
      }
    });
  };

  // Calculate Unit and Total Price
  const { unitPrice, totalPrice } = useMemo(() => {
    let base = Number(product.GiaGoc);
    if (selectedSize && selectedSize.GiaTangThem) {
      base += Number(selectedSize.GiaTangThem);
    }
    Object.values(selectedOptions).forEach(opts => {
      opts.forEach(opt => {
        if (opt.GiaTangThem) base += Number(opt.GiaTangThem);
      });
    });

    return {
      unitPrice: base,
      totalPrice: base * quantity
    };
  }, [product, selectedSize, selectedOptions, quantity]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const allSelectedOpts = Object.values(selectedOptions).flat();
    onAddToCart({
      MaSanPham: product.MaSanPham,
      TenSanPham: product.TenSanPham,
      HinhAnh: product.HinhAnh,
      MaKichThuoc: selectedSize ? selectedSize.MaKichThuoc : null,
      TenKichThuoc: selectedSize ? selectedSize.TenKichThuoc : 'Tiêu chuẩn',
      GiaKichThuoc: selectedSize ? selectedSize.GiaTangThem : 0,
      DonGia: unitPrice,
      SoLuong: quantity,
      GhiChu: note,
      TuyChon: allSelectedOpts
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-scale-up border border-slate-100">
        
        {/* Header Photo */}
        <div className="relative aspect-video w-full bg-slate-100 overflow-hidden shrink-0">
          <img
            src={product.HinhAnh}
            alt={product.TenSanPham}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent text-white">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{product.TenSanPham}</h2>
            <p className="text-xs sm:text-sm text-orange-100/90 mt-1 leading-relaxed max-w-xl font-medium">{product.MoTa}</p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Sizes */}
          {sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  1. Chọn Kích Thước (Size)
                </h4>
                <span className="text-[10px] font-black uppercase text-brand-600 bg-brand-50 border border-brand-200/60 px-2 py-0.5 rounded-md">
                  Bắt buộc
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {sizes.map((s) => {
                  const isSelected = selectedSize?.MaKichThuoc === s.MaKichThuoc;
                  return (
                    <button
                      key={s.MaKichThuoc}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/60 text-brand-950 font-black ring-2 ring-brand-500/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50/50'
                      }`}
                    >
                      <span className="text-xs sm:text-sm">{s.TenKichThuoc}</span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {s.GiaTangThem > 0 ? `+${formatVND(s.GiaTangThem)}` : 'Gốc'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option Groups */}
          {optionGroups.map((group, gIdx) => {
            const currentSelected = selectedOptions[group.MaNhomTuyChon] || [];
            return (
              <div key={group.MaNhomTuyChon}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    {gIdx + 2}. {group.TenNhom}
                  </h4>
                  <span className="text-[10px] font-bold text-slate-400">
                    {group.BatBuocChon ? (
                      <span className="text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md font-bold">Chọn 1</span>
                    ) : (
                      `Tối đa ${group.SoLuongToiDa || 1} món`
                    )}
                  </span>
                </div>

                <div className="space-y-2">
                  {(group.Options || group.TuyChon || []).map((opt) => {
                    const isChecked = currentSelected.some(o => o.MaTuyChon === opt.MaTuyChon);
                    return (
                      <button
                        key={opt.MaTuyChon}
                        type="button"
                        onClick={() => handleToggleOption(group, opt)}
                        className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all duration-150 text-xs sm:text-sm ${
                          isChecked
                            ? 'border-brand-500 bg-brand-50/40 text-brand-950 font-bold shadow-xs'
                            : 'border-slate-200/80 hover:border-slate-300 text-slate-700 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                              isChecked
                                ? 'bg-brand-500 border-brand-500 text-white'
                                : 'border-slate-300'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{opt.TenTuyChon}</span>
                        </div>
                        {opt.GiaTangThem > 0 && (
                          <span className="text-xs text-brand-600 font-black">
                            +{formatVND(opt.GiaTangThem)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Special Notes */}
          <div>
            <label className="text-xs font-black text-slate-900 uppercase tracking-wider block mb-2">
              Ghi chú cho quán (nếu có)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Giao ít đá, để trân châu riêng, mang thêm ống hút to..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
            />
          </div>

        </div>

        {/* Footer with Quantity Controls & Add to Cart */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center gap-4 shrink-0">
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-transform"
            >
              <Minus className="w-4 h-4 stroke-[2.5]" />
            </button>
            <span className="w-8 text-center font-black text-sm text-slate-900">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-transform"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              Thêm Vào Giỏ Hàng
            </span>
            <span className="font-black text-base">{formatVND(totalPrice)}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
