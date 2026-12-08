import React, { useState, useMemo, useRef, useEffect } from 'react';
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
  Tag,
  ArrowDown,
  ChevronDown,
  Check,
  TrendingDown,
  TrendingUp
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { formatVND } from '../../utils/currency';

// Utility: Normalize Vietnamese diacritics for unaccented search
function removeVietnameseTones(str) {
  if (!str) return '';
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
  str = str.replace(/đ/g, 'd');
  str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, 'A');
  str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, 'E');
  str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, 'I');
  str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, 'O');
  str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, 'U');
  str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, 'Y');
  str = str.replace(/Đ/g, 'D');
  return str.toLowerCase().trim();
}

export default function MenuPage({ categories, products, onSelectProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState(0); // 0 = Tất cả
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc', 'rating'
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24); // Tối ưu hiệu năng: nạp trước 24 món mượt mà
  const sortRef = useRef(null);

  // Criteria options for the custom combobox
  const sortOptions = [
    { value: 'popular', label: 'Bán chạy nhất (Lượt đặt cao)', icon: Flame, color: 'text-rose-500', bg: 'bg-rose-50' },
    { value: 'rating', label: 'Đánh giá cao nhất (5 sao)', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
    { value: 'price-asc', label: 'Giá: Thấp đến cao', icon: TrendingDown, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { value: 'price-desc', label: 'Giá: Cao đến thấp', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-50' }
  ];

  // Close combobox dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Curated Best-Seller Combos with verified genuine food/beverage photography
  const allCombos = useMemo(() => [
    {
      id: 'combo-1',
      title: 'Combo Sáng Đậm Đà',
      subtitle: 'Cà Phê Muối Xứ Huế + Bánh Su Kem Phô Mai (3 chiếc)',
      originalPrice: 59000,
      comboPrice: 47000,
      discount: '-20%',
      rating: 4.9,
      orders: 480,
      badge: 'Best Seller Sáng',
      categories: [2, 4], // Cà phê, Bánh
      mainProductId: 31, // Cà Phê Muối Xứ Huế (Hợp lệ trong CSDL MySQL)
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      sideImage: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500',
      sideItemLabel: 'Su Kem Phô Mai',
      items: ['1x Cà Phê Muối Xứ Huế', '1x Su Kem Phô Mai Vỏ Giòn']
    },
    {
      id: 'combo-2',
      title: 'Combo Trà Chiều Hoàng Gia',
      subtitle: 'Trà Sữa Trân Châu Hoàng Gia + Bánh Tiramisu Cà Phê Ý',
      originalPrice: 77000,
      comboPrice: 62000,
      discount: '-19%',
      rating: 5.0,
      orders: 620,
      badge: 'Top 1 Yêu Thích',
      categories: [1, 4], // Trà sữa, Bánh
      mainProductId: 1, // Trà Sữa Trân Châu Hoàng Gia
      image: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500',
      sideImage: 'https://images.unsplash.com/photo-1778008402773-f27c96136020?w=500',
      sideItemLabel: 'Bánh Tiramisu Ý',
      items: ['1x Trà Sữa Hoàng Gia (Size L)', '1x Tiramisu Ý Hảo Hạng']
    },
    {
      id: 'combo-3',
      title: 'Đại Tiệc Giòn Cay',
      subtitle: 'Gà Rán Giòn Sốt Cay Hàn Quốc + Trà Đào Cam Sả Tươi Mát',
      originalPrice: 88000,
      comboPrice: 69000,
      discount: '-22%',
      rating: 4.9,
      orders: 510,
      badge: 'Siêu Hot Trend',
      categories: [3, 1], // Thức ăn nhanh, Trà trái cây
      mainProductId: 56, // Gà Rán Giòn Sốt Cay
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      sideImage: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      sideItemLabel: 'Trà Đào Cam Sả',
      items: ['2x Đùi Gà Sốt Cay Seoul', '1x Trà Đào Cam Sả Mát Lạnh']
    },
    {
      id: 'combo-4',
      title: 'Năng Lượng Oolong & Phô Mai',
      subtitle: 'Trà Sữa Oolong Nướng Đài Loan + Tokbokki Phô Mai Kéo Sợi',
      originalPrice: 83000,
      comboPrice: 68000,
      discount: '-18%',
      rating: 4.8,
      orders: 390,
      badge: 'Cặp Đôi Hoàn Hảo',
      categories: [1, 3], // Trà sữa, Thức ăn nhanh
      mainProductId: 4, // Trà Sữa Oolong Nướng
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      sideImage: 'https://images.unsplash.com/photo-1743310835057-560495386d45?w=500',
      sideItemLabel: 'Trà Sữa Oolong',
      items: ['1x Tokbokki Phô Mai Kéo Sợi', '1x Trà Sữa Oolong Nướng']
    },
    {
      id: 'combo-5',
      title: 'Cà Phê Sáng & Croissant Bơ Pháp',
      subtitle: 'Bạc Xỉu Sữa Tươi 3 Tầng + Bánh Croissant Bơ Pháp Nướng',
      originalPrice: 66000,
      comboPrice: 52000,
      discount: '-21%',
      rating: 4.9,
      orders: 450,
      badge: 'Bữa Sáng Kiểu Pháp',
      categories: [2, 4], // Cà phê, Bánh
      mainProductId: 32, // Bạc Xỉu Sữa Tươi 3 Tầng
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      sideImage: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500',
      sideItemLabel: 'Croissant Bơ Pháp',
      items: ['1x Bạc Xỉu Sữa Tươi 3 Tầng', '1x Croissant Bơ Pháp Nướng']
    },
    {
      id: 'combo-6',
      title: 'Trà Trái Cây & Bánh Mì Muối Ớt',
      subtitle: 'Trà Trái Cây Tứ Quý Nhiệt Đới + Bánh Mì Nướng Muối Ớt',
      originalPrice: 69000,
      comboPrice: 54000,
      discount: '-22%',
      rating: 4.8,
      orders: 370,
      badge: 'Ăn Vặt Xế Chiều',
      categories: [1, 3], // Trà, Thức ăn nhanh
      mainProductId: 30, // Trà Trái Cây Tứ Quý
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      sideImage: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500',
      sideItemLabel: 'Bánh Mì Muối Ớt',
      items: ['1x Trà Trái Cây Tứ Quý', '1x Bánh Mì Nướng Muối Ớt Chà Bông']
    }
  ], []);

  // Tiêu đề, mô tả và biểu tượng động cho mục Combo dựa trên lựa chọn sắp xếp & danh mục
  const comboHeaderInfo = useMemo(() => {
    let categoryPrefix = '';
    if (activeCategory === 1) categoryPrefix = 'Trà Sữa & Trái Cây ';
    else if (activeCategory === 2) categoryPrefix = 'Cà Phê ';
    else if (activeCategory === 3) categoryPrefix = 'Thức Ăn Nhanh ';
    else if (activeCategory === 4) categoryPrefix = 'Bánh & Tráng Miệng ';

    switch (sortBy) {
      case 'rating':
        return {
          title: `Combo ${categoryPrefix}Đánh Giá Cao Nhất (5 Sao)`.trim(),
          subtitle: `Tuyển tập các combo ${categoryPrefix ? categoryPrefix.toLowerCase() : ''}được thực khách đánh giá xuất sắc 5 sao`.trim(),
          badge: 'Đánh Giá 5.0 ★',
          icon: Star,
          iconBg: 'from-amber-500 via-orange-500 to-yellow-400',
          badgeBg: 'from-amber-500 to-yellow-500'
        };
      case 'price-asc':
        return {
          title: `Combo ${categoryPrefix}Giá Tiết Kiệm Nhất`.trim(),
          subtitle: `Thưởng thức trọn gói combo ${categoryPrefix ? categoryPrefix.toLowerCase() : ''}với mức giá ưu đãi vừa túi tiền nhất`.trim(),
          badge: 'Tiết Kiệm Nhất',
          icon: TrendingDown,
          iconBg: 'from-emerald-500 via-teal-500 to-green-500',
          badgeBg: 'from-emerald-500 to-teal-500'
        };
      case 'price-desc':
        return {
          title: `Combo ${categoryPrefix}Thịnh Soạn & Cao Cấp Nhất`.trim(),
          subtitle: `Trải nghiệm đỉnh cao với các phần combo ${categoryPrefix ? categoryPrefix.toLowerCase() : ''}thịnh soạn, đầy đặn món ngon hảo hạng`.trim(),
          badge: 'Cao Cấp & Thịnh Soạn',
          icon: TrendingUp,
          iconBg: 'from-purple-600 via-indigo-500 to-brand-500',
          badgeBg: 'from-purple-600 to-indigo-600'
        };
      case 'popular':
      default:
        return {
          title: `Combo ${categoryPrefix}Bán Chạy Nhất Trong Ngày`.trim(),
          subtitle: `Gợi ý kết hợp đồ uống & món ăn kèm ${categoryPrefix ? categoryPrefix.toLowerCase() : ''}được yêu thích nhất hôm nay`.trim(),
          badge: 'Tiết kiệm đến 22%',
          icon: Flame,
          iconBg: 'from-rose-500 via-orange-500 to-amber-500',
          badgeBg: 'from-rose-500 to-amber-500'
        };
    }
  }, [sortBy, activeCategory]);

  // Danh sách Combo được lọc và sắp xếp động đồng bộ theo lựa chọn của người dùng
  const processedCombos = useMemo(() => {
    let list = [...allCombos];

    // Lọc theo danh mục
    if (activeCategory !== 0) {
      const filtered = list.filter(c => c.categories.includes(activeCategory));
      if (filtered.length > 0) {
        list = filtered;
      }
    }

    // Sắp xếp động theo mục combobox
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.comboPrice - b.comboPrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.comboPrice - a.comboPrice);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.orders - a.orders);
        break;
      case 'popular':
      default:
        list.sort((a, b) => b.orders - a.orders);
        break;
    }

    return list.slice(0, 4);
  }, [allCombos, activeCategory, sortBy]);

  const handleAddComboToCart = (combo) => {
    if (onAddToCart) {
      onAddToCart({
        MaSanPham: combo.mainProductId,
        TenSanPham: combo.title,
        TenKichThuoc: 'Combo Trọn Gói Tiết Kiệm',
        DonGia: combo.comboPrice,
        SoLuong: 1,
        HinhAnh: combo.image,
        GhiChu: combo.subtitle,
        TuyChon: []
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

  // Robust Search & Filter & Sort Logic
  const processedProducts = useMemo(() => {
    const rawTerm = searchTerm.trim().toLowerCase();
    const normTerm = removeVietnameseTones(searchTerm);

    let result = products.filter((p) => {
      let matchSearch = true;
      if (normTerm) {
        const normName = removeVietnameseTones(p.TenSanPham);
        const normDesc = removeVietnameseTones(p.MoTa);
        const rawName = (p.TenSanPham || '').toLowerCase();
        const rawDesc = (p.MoTa || '').toLowerCase();

        matchSearch =
          normName.includes(normTerm) ||
          normDesc.includes(normTerm) ||
          rawName.includes(rawTerm) ||
          rawDesc.includes(rawTerm);
      }

      const matchCat = activeCategory === 0 || p.MaDanhMuc === activeCategory;
      return matchSearch && matchCat;
    });

    // If searching within a specific category yields 0 results, fall back to searching all categories
    if (result.length === 0 && normTerm && activeCategory !== 0) {
      result = products.filter((p) => {
        const normName = removeVietnameseTones(p.TenSanPham);
        const normDesc = removeVietnameseTones(p.MoTa);
        const rawName = (p.TenSanPham || '').toLowerCase();
        const rawDesc = (p.MoTa || '').toLowerCase();

        return (
          normName.includes(normTerm) ||
          normDesc.includes(normTerm) ||
          rawName.includes(rawTerm) ||
          rawDesc.includes(rawTerm)
        );
      });
    }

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

  // Tự động reset số lượng hiển thị khi đổi bộ lọc hoặc tìm kiếm
  useEffect(() => {
    setVisibleCount(24);
  }, [activeCategory, searchTerm, sortBy]);

  const visibleProducts = useMemo(() => {
    return processedProducts.slice(0, visibleCount);
  }, [processedProducts, visibleCount]);

  const scrollToMenu = () => {
    const el = document.getElementById('thuc-don-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Hero Banner - Clickable badge that smoothly scrolls down to menu */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white p-6 sm:p-9 shadow-xl shadow-brand-500/15">
        
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <button
            onClick={scrollToMenu}
            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider text-orange-100 border border-white/25 shadow-xs transition-all cursor-pointer hover:scale-105 active:scale-95 group"
            title="Nhấp để cuộn xuống xem toàn bộ thực đơn"
          >
            <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Hệ Thống Đặt Món Trực Tuyến CS403C • 100 Món Đa Dạng</span>
            <ArrowDown className="w-3.5 h-3.5 text-amber-300 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Thưởng Thức Món Ngon Đậm Vị Khó Cưỡng
          </h1>

          <p className="text-orange-100 text-xs sm:text-sm leading-relaxed max-w-xl font-medium">
            Tự do tùy chọn kích thước ly, mức đường đá và thêm topping trân châu thạch dừa giòn béo theo chuẩn khẩu vị của bạn.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-orange-100">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-300" /> Giao hỏa tốc 20-30 phút
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Chuẩn VSTP 100%
            </span>
            <span className="flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-amber-300" /> Nhiều Combo Ưu Đãi Tiết Kiệm
            </span>
          </div>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* SECTION THỰC ĐƠN (ID = thuc-don-section)                              */}
      {/* ===================================================================== */}
      <div id="thuc-don-section" className="space-y-4 pt-2 scroll-mt-24">
        
        {/* ROW 1: CATEGORY FILTER BUTTONS - EQUAL 5-COLUMN GRID (KHỎI KÉO QUA KÉO LẠI) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5 w-full">
          <button
            onClick={() => setActiveCategory(0)}
            className={`w-full py-2.5 px-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-200 border text-center ${
              activeCategory === 0
                ? 'bg-brand-500 text-white border-brand-500 shadow-sm shadow-brand-500/25 font-black'
                : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-brand-600 border-slate-200/90 shadow-2xs'
            }`}
          >
            <Utensils className="w-4 h-4 stroke-[2.2] shrink-0" />
            <span className="truncate">Tất Cả Thực Đơn</span>
            <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-extrabold shrink-0 ${
              activeCategory === 0 ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {products.length}
            </span>
          </button>

          {categories.map((cat) => {
            const Icon = getCatIcon(cat.MaDanhMuc);
            const isSelected = activeCategory === cat.MaDanhMuc;
            const catCount = products.filter(p => p.MaDanhMuc === cat.MaDanhMuc).length;
            
            // Concise names so all 5 columns fit comfortably without awkward wrapping
            const shortNames = {
              1: 'Trà Sữa & Trái Cây',
              2: 'Cà Phê Truyền Thống',
              3: 'Thức Ăn Nhanh',
              4: 'Bánh & Tráng Miệng'
            };
            const displayName = shortNames[cat.MaDanhMuc] || cat.TenDanhMuc;

            return (
              <button
                key={cat.MaDanhMuc}
                onClick={() => setActiveCategory(cat.MaDanhMuc)}
                className={`w-full py-2.5 px-2 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-200 border text-center ${
                  isSelected
                    ? 'bg-brand-500 text-white border-brand-500 shadow-sm shadow-brand-500/25 font-black'
                    : 'bg-white text-slate-700 hover:bg-orange-50/70 hover:text-brand-600 border-slate-200/90 shadow-2xs'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2.2] shrink-0" />
                <span className="truncate">{displayName}</span>
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-extrabold shrink-0 ${
                  isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  {catCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* ROW 2: SEARCH BAR + SẮP XẾP */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 sm:p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs">
          
          {/* Enhanced Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm món ăn, thức uống (trà sữa, cà phê muối, gà rán, tiramisu...)"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-200"
                title="Xóa tìm kiếm"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Custom Combobox Dropdown: Sắp xếp thực đơn (Thay thế hộp select xám cứng thô của trình duyệt) */}
          <div className="relative shrink-0 self-end sm:self-auto" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border transition-all duration-200 select-none text-xs sm:text-sm font-bold shadow-2xs cursor-pointer ${
                isSortOpen
                  ? 'bg-orange-50/90 border-brand-500 ring-2 ring-brand-500/20 text-brand-600'
                  : 'bg-slate-50 border-slate-200 hover:border-brand-400 text-slate-700 hover:bg-orange-50/40'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-500 font-semibold hidden md:inline">Sắp xếp:</span>

              <div className="flex items-center gap-1.5 font-extrabold text-slate-800">
                {(() => {
                  const current = sortOptions.find((o) => o.value === sortBy) || sortOptions[0];
                  const CurIcon = current.icon;
                  return (
                    <>
                      <CurIcon className={`w-3.5 h-3.5 ${current.color}`} />
                      <span className="truncate max-w-[150px] sm:max-w-none">{current.label}</span>
                    </>
                  );
                })()}
              </div>

              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${
                  isSortOpen ? 'rotate-180 text-brand-600' : ''
                }`}
              />
            </button>

            {/* Custom Dropdown Floating Menu */}
            {isSortOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 sm:w-72 bg-white/95 backdrop-blur-md rounded-2xl p-1.5 border border-slate-200 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span>Sắp xếp thực đơn theo</span>
                  <SlidersHorizontal className="w-3 h-3 text-slate-400" />
                </div>

                <div className="space-y-1 mt-1">
                  {sortOptions.map((opt) => {
                    const isSelected = sortBy === opt.value;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.value);
                          setIsSortOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-xs font-black'
                            : 'text-slate-700 hover:bg-orange-50 hover:text-brand-600'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-white/20 text-white' : `${opt.bg} ${opt.color}`
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-left">
                            <span className="block leading-tight">{opt.label}</span>
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-white stroke-[3] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Live Search Indicator */}
        {searchTerm && (
          <div className="flex items-center justify-between text-xs text-slate-600 bg-orange-50/70 border border-orange-200/60 px-4 py-2 rounded-xl">
            <span>
              Kết quả tìm kiếm cho: <strong className="text-brand-600 font-extrabold">"{searchTerm}"</strong> (Tìm thấy {processedProducts.length} món)
            </span>
            <button
              onClick={() => setSearchTerm('')}
              className="text-brand-600 hover:underline font-bold"
            >
              Xem tất cả
            </button>
          </div>
        )}

        {/* ROW 3: COMBO DYNAMIC SECTION - SẮP XẾP & ĐỔI TÊN ĐỒNG BỘ THEO MỤC CHỌN */}
        {!searchTerm && processedCombos.length > 0 && (
          <section className="space-y-4 pt-1 animate-fade-in">
            {/* Header: Tiêu đề và biểu tượng động theo mục đang chọn */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-2xl bg-gradient-to-tr ${comboHeaderInfo.iconBg} text-white flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0 transition-all duration-300`}>
                  <comboHeaderInfo.icon className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight transition-all">
                      {comboHeaderInfo.title}
                    </h2>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r ${comboHeaderInfo.badgeBg} text-white shadow-xs`}>
                      {comboHeaderInfo.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    {comboHeaderInfo.subtitle}
                  </p>
                </div>
              </div>

              <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-xl hidden sm:flex items-center gap-1.5 shadow-2xs self-start sm:self-auto">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                Đã kèm ưu đãi trọn gói
              </div>
            </div>

            {/* Premium Combo Cards - Tự động đổi vị trí và danh sách theo sort/danh mục */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {processedCombos.map((combo) => (
                <div
                  key={combo.id}
                  className="group bg-white rounded-3xl p-3.5 border border-slate-200/80 shadow-xs hover:shadow-2xl hover:shadow-brand-500/12 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                >
                  <div>
                    {/* Hero Photo - Tỉ lệ 4/3 cân đối */}
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 mb-3">
                      <img
                        src={combo.image}
                        alt={combo.title}
                        className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                        }}
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                      {/* Tag giảm giá */}
                      <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-rose-600 to-amber-500 text-white text-[10.5px] font-black uppercase px-2.5 py-0.8 rounded-full shadow-md">
                        {combo.discount}
                      </span>

                      {/* Đánh giá sao */}
                      <span className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-black px-2 py-0.8 rounded-full shadow-md flex items-center gap-1 border border-white/60">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {combo.rating}
                      </span>

                      {/* Món ăn kèm */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-2.5 py-1.5 rounded-xl shadow-md border border-white/10 text-white">
                        <img
                          src={combo.sideImage}
                          alt={combo.sideItemLabel}
                          className="w-6 h-6 rounded-full object-cover border border-amber-300 shrink-0"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1778008402773-f27c96136020?w=500';
                          }}
                        />
                        <span className="text-[11px] font-bold tracking-tight truncate">
                          Kèm: <strong className="text-amber-300 font-extrabold">{combo.sideItemLabel}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Thông tin Combo */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-lg bg-orange-100/80 text-brand-700">
                          {combo.badge}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">{combo.orders} đã bán</span>
                      </div>

                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-snug">
                        {combo.title}
                      </h3>

                      <div className="space-y-1 py-1">
                        {combo.items.map((it, idx) => (
                          <div key={idx} className="text-[11px] text-slate-600 flex items-center gap-1.5 font-medium truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                            <span className="truncate">{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Giá & Nút chọn combo */}
                  <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10.5px] text-slate-400 line-through block font-medium leading-none">
                        {formatVND(combo.originalPrice)}
                      </span>
                      <span className="text-base font-black text-brand-600 tracking-tight leading-tight">
                        {formatVND(combo.comboPrice)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddComboToCart(combo)}
                      className="px-3.5 py-2 rounded-2xl bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                      title="Thêm Combo này vào giỏ"
                    >
                      <Plus className="w-4 h-4 stroke-[2.8]" />
                      <span>Chọn Combo</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </section>
        )}

        {/* ROW 4: PRODUCT GRID */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {searchTerm
                  ? `Kết Quả Tìm Kiếm Món Ăn`
                  : activeCategory === 0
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
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {visibleProducts.map((product, idx) => (
                  <ProductCard
                    key={product.MaSanPham}
                    product={product}
                    onSelect={onSelectProduct}
                    isPriority={idx < 4}
                  />
                ))}
              </div>

              {/* Tải thêm món mượt mà (Progressive Loading) */}
              {visibleCount < processedProducts.length && (
                <div className="pt-8 pb-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setVisibleCount((prev) => Math.min(prev + 24, processedProducts.length))}
                    className="px-6 py-3 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 text-slate-800 hover:text-brand-600 font-extrabold text-xs sm:text-sm shadow-xs hover:shadow-lg transition-all cursor-pointer flex items-center gap-2 group active:scale-95"
                  >
                    <span>Xem thêm 24 món ngon (Còn {processedProducts.length - visibleCount} món)</span>
                    <ArrowDown className="w-4 h-4 text-brand-500 group-hover:translate-y-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => setVisibleCount(processedProducts.length)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-brand-600 hover:underline transition-colors cursor-pointer"
                  >
                    Hiển thị toàn bộ ({processedProducts.length} món)
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>

    </div>
  );
}