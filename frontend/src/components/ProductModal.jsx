import React, { useState, useMemo } from 'react';
import { X, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { formatVND } from '../utils/currency';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const sizes = product.Sizes || [];
  const optionGroups = product.OptionGroups || [];

  // State: selected size (defaults to first size or null)
  const [selectedSize, setSelectedSize] = useState(sizes.length > 0 ? sizes[0] : null);

  // State: selected options map: { groupId: [optId1, optId2] }
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const initial = {};
    optionGroups.forEach(g => {
      // If required, pick first option
      if (g.BatBuocChon && g.Options && g.Options.length > 0) {
        initial[g.MaNhomTuyChon] = [g.Options[0]];
      } else {
        initial[g.MaNhomTuyChon] = [];
      }
    });
    return initial;
  });

  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  // Handle Option Toggle
  const handleToggleOption = (group, option) => {
    setSelectedOptions(prev => {
      const current = prev[group.MaNhomTuyChon] || [];
      const exists = current.some(o => o.MaTuyChon === option.MaTuyChon);

      if (group.BatBuocChon || group.SoLuongToiDa === 1) {
        // Single choice selection
        return { ...prev, [group.MaNhomTuyChon]: [option] };
      }

      // Multi-choice selection
      if (exists) {
        return {
          ...prev,
          [group.MaNhomTuyChon]: current.filter(o => o.MaTuyChon !== option.MaTuyChon)
        };
      } else {
        const max = group.SoLuongToiDa || 99;
        if (current.length >= max) return prev; // Limit reached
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
    // Add toppings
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-scale-up">
        
        {/* Header */}
        <div className="relative aspect-video w-full bg-orange-100 overflow-hidden shrink-0">
          <img
            src={product.HinhAnh}
            alt={product.TenSanPham}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
            <h2 className="text-xl font-bold">{product.TenSanPham}</h2>
            <p className="text-xs text-orange-200 line-clamp-1">{product.MoTa}</p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Sizes */}
          {sizes.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-2.5 flex items-center justify-between">
                <span>Chọn Kích Thước (Size)</span>
                <span className="text-xs font-normal text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">Bắt buộc</span>
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                {sizes.map((s) => {
                  const isSelected = selectedSize?.MaKichThuoc === s.MaKichThuoc;
                  return (
                    <button
                      key={s.MaKichThuoc}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/50 text-brand-900 font-bold ring-2 ring-brand-500/20'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <span className="text-sm">{s.TenKichThuoc}</span>
                      <span className="text-xs text-gray-500">
                        {s.GiaTangThem > 0 ? `+${formatVND(s.GiaTangThem)}` : 'Gốc'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option Groups */}
          {optionGroups.map((group) => {
            const currentSelected = selectedOptions[group.MaNhomTuyChon] || [];
            return (
              <div key={group.MaNhomTuyChon}>
                <div className="flex items-center justify-between mb-2.5">
                  <h4 className="text-sm font-bold text-gray-900">{group.TenNhom}</h4>
                  <span className="text-xs text-gray-500">
                    {group.BatBuocChon ? (
                      <span className="text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded-md">Chọn 1</span>
                    ) : (
                      `Tối đa ${group.SoLuongToiDa || 1} lựa chọn`
                    )}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {(group.Options || []).map((opt) => {
                    const isChecked = currentSelected.some(o => o.MaTuyChon === opt.MaTuyChon);
                    return (
                      <button
                        key={opt.MaTuyChon}
                        type="button"
                        onClick={() => handleToggleOption(group, opt)}
                        className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-colors text-sm ${
                          isChecked
                            ? 'border-brand-500 bg-brand-50/40 text-brand-900 font-semibold'
                            : 'border-gray-100 hover:border-gray-200 text-gray-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                              isChecked
                                ? 'bg-brand-500 border-brand-500 text-white'
                                : 'border-gray-300'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{opt.TenTuyChon}</span>
                        </div>
                        {opt.GiaTangThem > 0 && (
                          <span className="text-xs text-brand-600 font-medium">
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
            <label className="text-sm font-bold text-gray-900 block mb-1.5">
              Ghi chú cho quán (nếu có)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Giao ít đá, để trân châu riêng..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

        </div>

        {/* Footer with Qty & Add to Cart */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center gap-4 shrink-0">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-600 active:scale-95 transition-transform"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center font-bold text-sm text-gray-800">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-600 active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-bold text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-between"
          >
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4" />
              Thêm vào giỏ hàng
            </span>
            <span>{formatVND(totalPrice)}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
