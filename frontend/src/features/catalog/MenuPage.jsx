import React, { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  Flame,
  Coffee,
  Cake,
  Utensils,
  X,
  SlidersHorizontal,
  ShieldCheck,
  Clock,
  ThumbsUp
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';

export default function MenuPage({ categories, products, onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState(0); // 0 = Tất cả
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc', 'rating'

  // Category Icon helper
  const getCatIcon = (catId) => {
    switch (catId) {
      case 1: return Coffee;
      case 2: return Flame;
      case 3: return Utensils;
      case 4: return Cake;
      default: return Utensils;
    }
  };

  // Filtered & Sorted products
  const processedProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchCat = activeCategory === 0 || p.MaDanhMuc === activeCategory;
      const matchSearch =
        p.TenSanPham.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.MoTa.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.GiaGoc - b.GiaGoc);
        break;
      case 'price-desc':
        result.sort((a, b) => b.GiaGoc - a.GiaGoc);
        break;
      case 'rating':
        result.sort((a, b) => (b.Rating || 0) - (a.Rating || 0));
        break;
      case 'popular':
      default:
        result.sort((a, b) => (b.LuotDat || 0) - (a.LuotDat || 0));
        break;
    }

    return result;
  }, [products, activeCategory, searchTerm, sortBy]);

  return (
    <div className="space-y-10">
      
      {/* Hero Banner with Modern Warm Aesthetic */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white p-8 sm:p-12 shadow-2xl shadow-brand-500/20">
        
        {/* Subtle Background Art */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none hidden md:flex items-center justify-center text-9xl select-none">
          🧋
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-orange-100 border border-white/20 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            Hệ Thống Đặt Đồ Ăn - Thức Uống F&B CS403C
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Thưởng Thức Món Ngon Đậm Vị Khó Cưỡng
          </h1>

          <p className="text-orange-100 text-xs sm:text-sm leading-relaxed max-w-xl">
            Tự do tùy chọn kích thước ly, mức đường đá và thêm topping trân châu thạch dừa giòn béo theo chuẩn khẩu vị của riêng bạn.
          </p>

          {/* Search Box in Hero */}
          <div className="pt-2 max-w-md">
            <div className="relative group">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm món trà sữa, cà phê muối, gà rán sốt cay..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm font-semibold shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-400/40 transition-all"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Value Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-orange-100/90">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-300" /> Giao nhanh 20-30 phút
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Đảm bảo chuẩn an toàn VSTP
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Cá nhân hóa hương vị
            </span>
          </div>
        </div>

      </div>

      {/* Category Pills & Sorting Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-1">
            <button
              onClick={() => setActiveCategory(0)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black shrink-0 transition-all duration-200 ${
                activeCategory === 0
                  ? 'bg-gradient-to-r from-brand-600 to-orange-500 text-white shadow-md shadow-brand-500/25 scale-102'
                  : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-brand-600 border border-slate-200/80 shadow-2xs'
              }`}
            >
              Tất Cả Thực Đơn ({products.length})
            </button>

            {categories.map((cat) => {
              const Icon = getCatIcon(cat.MaDanhMuc);
              const isSelected = activeCategory === cat.MaDanhMuc;
              return (
                <button
                  key={cat.MaDanhMuc}
                  onClick={() => setActiveCategory(cat.MaDanhMuc)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 flex items-center gap-2 transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-brand-600 to-orange-500 text-white shadow-md shadow-brand-500/25 scale-102'
                      : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-brand-600 border border-slate-200/80 shadow-2xs'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.TenDanhMuc}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-2xs cursor-pointer"
            >
              <option value="popular">Bán chạy nhất</option>
              <option value="rating">Đánh giá 5 sao</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>

        </div>
      </div>

      {/* Product Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {activeCategory === 0
                ? 'Thực Đơn Món Ăn & Thức Uống'
                : categories.find(c => c.MaDanhMuc === activeCategory)?.TenDanhMuc}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Tìm thấy <strong className="text-brand-600">{processedProducts.length}</strong> món ngon sẵn sàng phục vụ
            </p>
          </div>
        </div>

        {processedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-dashed border-slate-200 shadow-xs space-y-3">
            <div className="w-16 h-16 rounded-full bg-orange-50 text-orange-400 flex items-center justify-center mx-auto">
              <Utensils className="w-8 h-8" />
            </div>
            <p className="font-extrabold text-slate-700 text-base">Không tìm thấy món ăn phù hợp</p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Hãy thử xóa từ khóa tìm kiếm hoặc chọn danh mục khác để tiếp tục lựa món bạn nhé!
            </p>
            <button
              onClick={() => { setActiveCategory(0); setSearchTerm(''); }}
              className="px-4 py-2 bg-brand-50 text-brand-600 rounded-xl text-xs font-bold hover:bg-brand-100 transition-colors"
            >
              Xem lại tất cả món
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {processedProducts.map((product) => (
              <ProductCard
                key={product.MaSanPham}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
