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
  Tag,
  Check
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { formatVND } from '../../utils/currency';

export default function MenuPage({ categories, products, onSelectProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState(0); // 0 = Tất cả
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc', 'rating'

  // Curated Best-Seller Combos with verified genuine food/beverage photography
  const bestSellerCombos = [
    {
      id: 'combo-1',
      title: 'Combo Đậm Đà Ngày Mới',
      subtitle: 'Cà Phê Muối Xứ Huế + Bánh Su Kem Phô Mai (3 chiếc)',
      originalPrice: 59000,
      comboPrice: 47000,
      discount: '-20%',
      rating: 4.9,
      orders: 480,
      badge: 'Best Seller Sáng',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      sideImage: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      items: ['1x Cà Phê Muối Xứ Huế', '1x Su Kem Phô Mai Vỏ Giòn']
    },
    {
      id: 'combo-2',
      title: 'Combo Thảnh Thơi Trà Chiều',
      subtitle: 'Trà Sữa Trân Châu Hoàng Gia + Bánh Tiramisu Cà Phê Ý',
      originalPrice: 77000,
      comboPrice: 62000,
      discount: '-19%',
      rating: 5.0,
      orders: 620,
      badge: 'Top 1 Yêu Thích',
      image: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500',
      sideImage: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
      items: ['1x Trà Sữa Hoàng Gia (Size L)', '1x Tiramisu Ý Hảo Hạng']
    },
    {
      id: 'combo-3',
      title: 'Đại Tiệc Ăn Vặt Giòn Cay',
      subtitle: 'Gà Rán Giòn Sốt Cay Hàn Quốc + Trà Đào Cam Sả Tươi Mát',
      originalPrice: 88000,
      comboPrice: 69000,
      discount: '-22%',
      rating: 4.9,
      orders: 510,
      badge: 'Siêu Hot Trend',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      sideImage: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      items: ['2x Đùi Gà Sốt Cay Seoul', '1x Trà Đào Cam Sả Mát Lạnh']
    },
    {
      id: 'combo-4',
      title: 'Combo Năng Lượng Giới Trẻ',
      subtitle: 'Trà Sữa Oolong Nướng Đài Loan + Tokbokki Phô Mai Kéo Sợi',
      originalPrice: 83000,
      comboPrice: 68000,
      discount: '-18%',
      rating: 4.8,
      orders: 390,
      badge: 'Cặp Đôi Hoàn Hảo',
      image: 'https://images.unsplash.com/photo-1743310835057-560495386d45?w=500',
      sideImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      items: ['1x Trà Sữa Oolong Nướng', '1x Tokbokki Phô Mai Kéo Sợi']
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
    <div className="space-y-8">
      
      {/* Hero Banner - Compact & Clean */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white p-6 sm:p-9 shadow-xl shadow-brand-500/15">
        
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-orange-100 border border-white/20 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            Hệ Thống Đặt Món Trực Tuyến CS403C • 100 Món Đa Dạng
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Thưởng Thức Món Ngon Đậm Vị Khó Cưỡng
          </h1>

          <p className="text-orange-100 text-xs sm:text-sm leading-relaxed max-w-xl font-medium">
            Tự do tùy chọn kích thước ly, mức đường đá và thêm topping trân châu thạch dừa giòn béo theo chuẩn khẩu vị của bạn.
          </p>

          {/* Search Box in Hero */}
          <div className="pt-1 max-w-md">
            <div className="relative group">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm món trà sữa, cà phê muối, gà rán, tiramisu..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all border border-orange-100"
              />
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-brand-600 transition-colors" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* SECTION: BẢNG COMBO BÁN CHẠY NHẤT (GỌN GÀNG, SANG TRỌNG, DỄ THẤY)   */}
      {/* ===================================================================== */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200/60 shadow-2xs">
              <Flame className="w-4.5 h-4.5 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                Bảng Combo Bán Chạy Nhất
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                  Tiết kiệm đến 22%
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                Ưu đãi kết hợp đồ uống & món ăn được thực khách đặt nhiều nhất hôm nay
              </p>
            </div>
          </div>

          <div className="text-[11px] font-bold text-slate-500 hidden sm:flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Đã kèm topping & giảm giá trực tiếp
          </div>
        </div>

        {/* 4 Compact & Neat Combo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {bestSellerCombos.map((combo) => (
            <div
              key={combo.id}
              className="group bg-slate-50/70 hover:bg-white rounded-2xl p-3 border border-slate-200/80 hover:border-brand-500 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Dual Image Preview */}
                <div className="relative h-28 rounded-xl overflow-hidden bg-slate-200 mb-2.5 flex">
                  <div className="w-1/2 h-full relative overflow-hidden border-r border-white">
                    <img
                      src={combo.image}
                      alt={combo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                      }}
                    />
                  </div>
                  <div className="w-1/2 h-full relative overflow-hidden">
                    <img
                      src={combo.sideImage}
                      alt={combo.subtitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500';
                      }}
                    />
                  </div>

                  {/* Discount tag badge */}
                  <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-md shadow-sm">
                    {combo.discount}
                  </span>

                  {/* Rating */}
                  <span className="absolute bottom-1.5 right-1.5 bg-white/95 backdrop-blur-xs text-slate-800 text-[10px] font-black px-1.5 py-0.2 rounded-md shadow-xs flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                    {combo.rating}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-orange-100/70 text-brand-700">
                      {combo.badge}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{combo.orders} đã bán</span>
                  </div>

                  <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                    {combo.title}
                  </h3>

                  <div className="space-y-0.5 pt-0.5">
                    {combo.items.map((it, idx) => (
                      <div key={idx} className="text-[10.5px] text-slate-600 flex items-center gap-1 font-medium truncate">
                        <span className="w-1 h-1 rounded-full bg-brand-500 shrink-0" />
                        <span className="truncate">{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-2.5 mt-2 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <span className="text-[10.5px] text-slate-400 line-through block leading-none">
                    {formatVND(combo.originalPrice)}
                  </span>
                  <span className="text-sm font-black text-brand-600 tracking-tight leading-tight">
                    {formatVND(combo.comboPrice)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddComboToCart(combo)}
                  className="px-2.5 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-[11px] shadow-xs flex items-center gap-1 active:scale-95 transition-all"
                  title="Thêm Combo này vào giỏ"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
                  <span>Chọn Combo</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION: CATEGORY FILTER BUTTONS (VỪA VẶN, GỌN GÀNG, DỄ NHÌN)        */}
      {/* ===================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Category Filter Pills - Moderate & Sleek */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-1">
            <button
              onClick={() => setActiveCategory(0)}
              className={`px-4 py-2 sm:px-4.5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold shrink-0 flex items-center gap-2 transition-all duration-200 border ${
                activeCategory === 0
                  ? 'bg-brand-500 text-white border-brand-500 shadow-sm shadow-brand-500/25 font-black'
                  : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-brand-600 border-slate-200/90 shadow-2xs'
              }`}
            >
              <Utensils className="w-4 h-4 stroke-[2.2]" />
              <span>Tất Cả Thực Đơn</span>
              <span className={`text-[11px] px-2 py-0.2 rounded-full font-extrabold ${
                activeCategory === 0 ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-700'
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
                  className={`px-4 py-2 sm:px-4.5 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold shrink-0 flex items-center gap-2 transition-all duration-200 border ${
                    isSelected
                      ? 'bg-brand-500 text-white border-brand-500 shadow-sm shadow-brand-500/25 font-black'
                      : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-brand-600 border-slate-200/90 shadow-2xs'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2.2]" />
                  <span>{cat.TenDanhMuc}</span>
                  <span className={`text-[11px] px-2 py-0.2 rounded-full font-extrabold ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {catCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto bg-white px-3 py-1.5 rounded-2xl border border-slate-200 shadow-2xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-800 text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="popular">Bán chạy nhất (Lượt đặt cao)</option>
              <option value="rating">Đánh giá 5 sao</option>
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
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {activeCategory === 0
                ? 'Thực Đơn Món Ăn & Thức Uống'
                : categories.find(c => c.MaDanhMuc === activeCategory)?.TenDanhMuc}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Hiển thị <strong className="text-brand-600 font-bold">{processedProducts.length}</strong> món ngon sẵn sàng phục vụ
            </p>
          </div>
        </div>

        {processedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-dashed border-slate-200 shadow-xs space-y-3">
            <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-400 flex items-center justify-center mx-auto">
              <Utensils className="w-7 h-7" />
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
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