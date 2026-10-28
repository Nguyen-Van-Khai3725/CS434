import React from 'react';
import {
  Sparkles,
  ThumbsUp,
  TrendingUp,
  History,
  Heart,
  Bot,
  Zap,
  CheckCircle2
} from 'lucide-react';
import ProductCard from '../../components/ProductCard';

export default function RecommendationSection({ recommendations, onSelectProduct }) {
  return (
    <div className="space-y-10">
      
      {/* Intro Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-brand-600 text-white p-8 sm:p-12 shadow-2xl shadow-amber-500/20">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-amber-100 border border-white/20 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
            Tính Năng Trọng Tâm: Gợi Ý Món Yêu Thích (Mục 2.2.18 & 2.5.9)
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Gợi Ý Món Ăn Chuẩn Khẩu Vị Dành Riêng Cho Bạn
          </h1>

          <p className="text-amber-100 text-xs sm:text-sm leading-relaxed max-w-2xl">
            Ứng dụng giải thuật phân tích thông minh dựa trên lịch sử đơn hàng, thói quen gọi món và các sản phẩm bán chạy nhất hệ thống để đề xuất món ăn lý tưởng nhất cho bạn.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold text-amber-100">
            <span className="flex items-center gap-1.5 bg-black/15 px-3 py-1 rounded-xl">
              <Bot className="w-4 h-4 text-amber-300" /> Thuật toán: Hybrid Recommendation
            </span>
            <span className="flex items-center gap-1.5 bg-black/15 px-3 py-1 rounded-xl">
              <Zap className="w-4 h-4 text-amber-300" /> Tự động cập nhật thời gian thực
            </span>
          </div>
        </div>

        {/* Decorative Art */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20 hidden md:block text-9xl pointer-events-none select-none">
          ✨
        </div>
      </div>

      {/* 3 Pillars of the Recommendation Engine */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-brand-600 flex items-center justify-center">
            <History className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h4 className="font-black text-sm text-slate-900 mb-1">
              1. Lịch Sử & Thói Quen Gọi Món
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tự động phân tích các món bạn từng đặt thành công trong quá khứ, phát hiện nhóm danh mục ưu tiên để đề xuất món có cùng hương vị.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h4 className="font-black text-sm text-slate-900 mb-1">
              2. Xu Hướng Món Bán Chạy Nhất
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Cập nhật liên tục những món có số lượng order áp đảo từ cộng đồng thực khách, đảm bảo trải nghiệm các món ngon hot nhất.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <Heart className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h4 className="font-black text-sm text-slate-900 mb-1">
              3. Điểm Đánh Giá 5 Sao Thực Khách
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Lọc bỏ các món đánh giá thấp, ưu tiên tuyệt đối cho những món ăn nhận được phản hồi chất lượng từ 4.5 đến 5.0 sao.
            </p>
          </div>
        </div>

      </div>

      {/* Recommended Items Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
              <ThumbsUp className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Danh Sách Món Được Đề Xuất Riêng Cho Bạn
              </h2>
              <span className="text-xs text-slate-400">
                Được cá nhân hóa dựa trên dữ liệu bảng <strong className="text-brand-600">GoiYMonAn</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {recommendations.map((product) => (
            <ProductCard
              key={product.MaSanPham}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
