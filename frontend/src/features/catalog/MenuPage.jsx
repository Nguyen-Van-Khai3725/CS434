import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Flame, Coffee, Cake, Utensils, Award } from 'lucide-react';
import ProductCard from '../../components/ProductCard';

export default function MenuPage({ categories, products, onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState(0); // 0 = Tất cả
  const [searchTerm, setSearchTerm] = useState('');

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

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === 0 || p.MaDanhMuc === activeCategory;
      const matchSearch = p.TenSanPham.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.MoTa.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, searchTerm]);

  return (
    <div className="space-y-10">
      
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white p-8 sm:p-12 shadow-xl shadow-brand-500/20">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-orange-100">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Hệ thống đặt món F&B thông minh
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Thưởng Thức Hương Vị Đậm Đà Khó Quên
          </h1>
          <p className="text-orange-100 text-sm sm:text-base leading-relaxed">
            Hàng chục thức uống trà sữa, cà phê nguyên chất và món ăn vặt giòn rụm đang chờ bạn. Tự do tùy biến lượng đường, đá và topping theo khẩu vị!
          </p>

          {/* Search Box in Hero */}
          <div className="pt-2 max-w-md">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm trà sữa, cà phê muối, gà rán..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm font-medium shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-400/40"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none hidden md:flex items-center justify-center text-9xl">
          🧋
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveCategory(0)}
          className={`px-5 py-2.5 rounded-2xl text-sm font-bold shrink-0 transition-all ${
            activeCategory === 0
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
              : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-200'
          }`}
        >
          Tất cả thực đơn ({products.length})
        </button>

        {categories.map((cat) => {
          const Icon = getCatIcon(cat.MaDanhMuc);
          const isSelected = activeCategory === cat.MaDanhMuc;
          return (
            <button
              key={cat.MaDanhMuc}
              onClick={() => setActiveCategory(cat.MaDanhMuc)}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold shrink-0 flex items-center gap-2 transition-all ${
                isSelected
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
                  : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.TenDanhMuc}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              {activeCategory === 0
                ? 'Tất Cả Món Ngon'
                : categories.find(c => c.MaDanhMuc === activeCategory)?.TenDanhMuc}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Hiển thị {filteredProducts.length} món sẵn sàng phục vụ
            </p>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-gray-400 border border-dashed border-gray-200">
            <Utensils className="w-12 h-12 mx-auto mb-3 text-orange-300" />
            <p className="font-bold text-gray-600 text-base">Không tìm thấy món nào phù hợp</p>
            <p className="text-xs text-gray-400 mt-1">Vui lòng thử từ khóa tìm kiếm hoặc chọn danh mục khác</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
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
