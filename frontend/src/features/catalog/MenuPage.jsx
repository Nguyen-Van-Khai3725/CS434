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
  Star,
  Plus,
  Percent,
  TrendingUp,
  Tag
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { formatVND } from '../../utils/currency';

export default function MenuPage({ categories, products, onSelectProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState(0); // 0 = Tất cả
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc', 'rating'

  // Best-seller Combo dataset
  const bestSellerCombos = [
    {
      id: 'combo-1',
      title: 'Combo Đậm Đà Ngày Mới',
      subtitle: 'Cà Phê Muối Xứ Huế + Bánh Su Kem Phô Mai Vỏ Giòn Craquelin',
      originalPrice: 59000,
      comboPrice: 47000,
      discount: '20%',
      rating: 4.9,
      orders: 480,
      badge: 'Best Seller Buổi Sáng',
      color: 'from-amber-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      sideImage: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      items: ['1x Cà Phê Muối Xứ Huế', '1x Su Kem Phô Mai (3 chiếc)']
    },
    {
      id: 'combo-2',
      title: 'Combo Thảnh Thơi Trà Chiều',
      subtitle: 'Trà Sữa Trân Châu Hoàng Gia + Bánh Tiramisu Cà Phê Ý',
      originalPrice: 77000,
      comboPrice: 62000,
      discount: '19%',
      rating: 5.0,
      orders: 620,
      badge: 'Signature Combo',
      color: 'from-brand-600 to-rose-600',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500',
      sideImage: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
      items: ['1x Trà Sữa Hoàng Gia (Size L)', '1x Tiramisu Ý Hảo Hạng']
    },
    {
      id: 'combo-3',
      title: 'Đại Tiệc Ăn Vặt Giòn Cay',
      subtitle: 'Gà Rán Giòn Sốt Cay Hàn Quốc + Trà Đào Cam Sả Tươi Mát',
      originalPrice: 88000,
      comboPrice: 69000,
      discount: '22%',
      rating: 4.9,
      orders: 510,
      badge: 'Siêu Hot Trend',
      color: 'from-red-600 to-orange-500',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      sideImage: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      items: ['2x Đùi Gà Sốt Cay Seoul', '1x Trà Đào Cam Sả Giải Nhiệt']
    },
    {
      id: 'combo-4',
      title: 'Combo Năng Lượng Giới Trẻ',
      subtitle: 'Trà Sữa Oolong Nướng Đài Loan + Tokbokki Phô Mai Kéo Sợi',
      originalPrice: 83000,
      comboPrice: 68000,
      discount: '18%',
      rating: 4.8,
      orders: 390,
      badge: 'Cặp Đôi Hoàn Hảo',
      color: 'from-indigo-600 to-purple-600',
      image: 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500',
      sideImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      items: ['1x Trà Sữa Oolong Nướng', '1x Tokbokki Phô Mai Đẫm Sốt']
    }
  ];

  const handleAddComboToCart = (combo) => {
    if (onAddToCart) {
      onAddToCart({
        MaSanPham: 9990 + Number(combo.id.replace('combo-', '')),
        TenSanPham: combo.title,
        TenKichThuoc: 'Combo Trọn Gói Tiết Kiệm',
        DonGia: combo.comboPrice,
        SoLuong: 1,
        HinhAnh: combo.image,
        GhiChu: combo.subtitle,
        TuyChon: [{ MaTuyChon: 99, TenTuyChon: 'Ưu đãi tiết kiệm ' + combo.discount, GiaTangThem: 0 }]
      });
    }
  };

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
    <div className="space-y-12">
      
      {/* Hero Banner with Modern Warm Aesthetic */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white p-8 sm:p-12 shadow-2xl shadow-brand-500/25">
        
        {/* Subtle Background Art */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden md:flex items-center justify-center text-9xl select-none">
          🧋
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-orange-100 border border-white/25 shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
            Hệ Thống Đặt Món Trực Tuyến CS403C • 100 Món Đặc Sắc
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Thưởng Thức Món Ngon Đậm Vị Khó Cưỡng
          </h1>

          <p className="text-orange-100 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
            Tự do tùy chọn kích thước ly, mức đường đá và thêm topping trân châu thạch dừa giòn béo theo chuẩn khẩu vị của riêng bạn.
          </p>

          {/* Search Box in Hero */}
          <div className="pt-2 max-w-lg">
            <div className="relative group">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm trà sữa, cà phê muối, gà rán, tiramisu..."
                className="w-full pl-12 pr-11 py-4 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-sm sm:text-base font-bold shadow-2xl focus:outline-none focus:ring-4 focus:ring-amber-300 transition-all border border-orange-100"
              />
              <Search className="w-6 h-6 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-brand-600 transition-colors" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Value Badges */}
          <div className="pt-3 flex flex-wrap items-center gap-5 text-xs sm:text-sm font-extrabold text-orange-100">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-300" /> Giao hỏa tốc 20-30 phút
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-300" /> Chuẩn an toàn VSTP 100%
            </span>
            <span className="flex items-center gap-2">
              <Percent className="w-4 h-4 text-amber-300" /> Nhiều Combo Ưu Đãi Lớn
            </span>
          </div>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* SECTION: COMBO BÁN CHẠY NHẤT & SIÊU TIẾT KIỆM (HOT DEALS SHOWCASE)  */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 border border-rose-200/80 px-3 py-1 rounded-full text-xs font-black uppercase mb-1.5">
              <Flame className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
              Ưu Đãi Đặc Biệt Trong Ngày
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Combo Bán Chạy Nhất & Siêu Tiết Kiệm
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Sự kết hợp hoàn hảo giữa món ăn và thức uống được đặt nhiều nhất • Giảm đến 22% so với giá gọi lẻ
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-black text-brand-600 bg-brand-50 border border-brand-200 px-3 py-1.5 rounded-xl self-start sm:self-auto">
            <TrendingUp className="w-4 h-4" />
            Đã có hơn 2.000+ Combo được phục vụ
          </div>
        </div>

        {/* 4 Stunning Combo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellerCombos.map((combo) => (
            <div
              key={combo.id}
              className="group bg-white rounded-3xl p-4 border-2 border-slate-200/80 hover:border-brand-500 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top Discount Badge */}
              <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black text-[11px] uppercase px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                <Tag className="w-3 h-3 fill-white" />
                Tiết kiệm {combo.discount}
              </div>

              {/* Combo Image Collage */}
              <div>
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-100 mb-3.5 flex">
                  {/* Primary Item Photo */}
                  <div className="w-1/2 h-full relative overflow-hidden border-r-2 border-white">
                    <img
                      src={combo.image}
                      alt={combo.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500';
                      }}
                    />
                  </div>
                  {/* Secondary Item Photo */}
                  <div className="w-1/2 h-full relative overflow-hidden">
                    <img
                      src={combo.sideImage}
                      alt={combo.subtitle}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500';
                      }}
                    />
                  </div>

                  {/* Rating Pill overlay */}
                  <div className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md border border-white/60">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span className="text-[11px] font-black text-slate-800">{combo.rating}</span>
                    <span className="text-[10px] text-slate-400">({combo.orders})</span>
                  </div>
                </div>

                {/* Combo Info */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">
                      {combo.badge}
                    </span>
                  </div>

                  <h3 className="font-black text-base text-slate-900 group-hover:text-brand-600 transition-colors leading-tight line-clamp-1">
                    {combo.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {combo.subtitle}
                  </p>

                  {/* Items Included Tags */}
                  <div className="pt-1.5 space-y-1">
                    {combo.items.map((it, idx) => (
                      <div key={idx} className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                        <span className="truncate">{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pricing & Add Button */}
              <div className="pt-3.5 mt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 line-through block font-medium">
                    {formatVND(combo.originalPrice)}
                  </span>
                  <span className="text-lg font-black text-brand-600 tracking-tight">
                    {formatVND(combo.comboPrice)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddComboToCart(combo)}
                  className="px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-xs shadow-md shadow-brand-500/25 flex items-center gap-1.5 active:scale-95 transition-all"
                  title="Thêm Combo này vào giỏ"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Chọn Combo</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION: CATEGORY FILTER BUTTONS & SORT SELECTOR (BIGGER & PROMINENT) */}
      {/* ===================================================================== */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          
          {/* Category Filter Buttons - Upgraded to Big, Bold, Eye-catching */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none flex-1">
            <button
              onClick={() => setActiveCategory(0)}
              className={`px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl text-sm sm:text-base font-black shrink-0 flex items-center gap-3 transition-all duration-300 border-2 ${
                activeCategory === 0
                  ? 'bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white shadow-xl shadow-brand-500/30 scale-105 border-transparent'
                  : 'bg-white text-slate-700 hover:bg-orange-50 hover:text-brand-600 border-slate-200/90 shadow-xs hover:border-orange-300 hover:scale-102'
              }`}
            >
              <Utensils className="w-5 h-5 stroke-[2.4]" />
              <span>Tất Cả Thực Đơn</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-black ${
                activeCategory === 0 ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-800'
              }`}>
                {products.length}
              </span>
            </button>

            {categories.map((cat) => {
              const Icon = getCatIcon(cat.MaDanhMuc);
              const isSelected = activeCategory === cat.MaDanhMuc;
              const catCount = products.filter(p => p.MaDanhMuc === cat.MaDanhMuc).length;
              return (
                <button
                  key={cat.MaDanhMuc}
                  onClick={() => setActiveCategory(cat.MaDanhMuc)}
                  className={`px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl text-sm sm:text-base font-black shrink-0 flex items-center gap-3 transition-all duration-300 border-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white shadow-xl shadow-brand-500/30 scale-105 border-transparent'
                      : 'bg-white text-slate-700 hover:bg-orange-50 hover:text-brand-600 border-slate-200/90 shadow-xs hover:border-orange-300 hover:scale-102'
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[2.4]" />
                  <span>{cat.TenDanhMuc}</span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-black ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-800'
                  }`}>
                    {catCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2.5 shrink-0 self-end lg:self-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 ml-1.5" />
            <span className="text-xs font-black text-slate-500 hidden sm:inline">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-800 text-xs sm:text-sm font-black focus:outline-none cursor-pointer pr-2"
            >
              <option value="popular">Bán chạy nhất (Lượt đặt cao)</option>
              <option value="rating">Đánh giá cao nhất (5 sao)</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* SECTION: PRODUCT GRID                                                */}
      {/* ===================================================================== */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {activeCategory === 0
                ? 'Thực Đơn Món Ăn & Thức Uống'
                : categories.find(c => c.MaDanhMuc === activeCategory)?.TenDanhMuc}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              Hiển thị <strong className="text-brand-600 font-black">{processedProducts.length}</strong> món ngon sẵn sàng phục vụ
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
              className="px-5 py-2.5 bg-brand-50 text-brand-600 rounded-xl text-xs font-bold hover:bg-brand-100 transition-colors"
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