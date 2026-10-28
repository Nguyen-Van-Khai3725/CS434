import React from 'react';
import { Sparkles, ThumbsUp, TrendingUp, History, Heart } from 'lucide-react';
import ProductCard from '../../components/ProductCard';

export default function RecommendationSection({ recommendations, onSelectProduct }) {
  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-brand-600 rounded-3xl p-8 text-white shadow-xl shadow-amber-500/20">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-amber-100">
            <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200" />
            Tính năng nổi bật (Mục 2.2.18 Báo Cáo)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Gợi Ý Món Ăn Yêu Thích Dành Riêng Cho Bạn
          </h1>
          <p className="text-amber-100 text-sm leading-relaxed">
            Hệ thống phân tích lịch sử các đơn hàng trước đó, hành vi tiêu dùng và đánh giá chất lượng thực khách để đề xuất những món ngon chuẩn khẩu vị nhất cho bạn.
          </p>
        </div>
      </div>

      {/* Algorithm explanation cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-sm flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-600 flex items-center justify-center shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-1">Dựa trên lịch sử mua</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Tự động nhận diện các nhóm hương vị trà sữa hoặc cà phê bạn thường gọi để giới thiệu món tương tự.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-sm flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-1">Xu hướng bán chạy</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Cập nhật các món best-seller có lượt đặt cao nhất trong ngày từ cộng đồng thực khách.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-sm flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900 mb-1">Đánh giá 5 sao cao</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Ưu tiên những món nhận được phản hồi tích cực và điểm số trung bình từ 4.5/5 trở lên.
            </p>
          </div>
        </div>
      </div>

      {/* Recommended Items Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ThumbsUp className="w-5 h-5 text-brand-600" />
            Danh Sách Món Được Đề Xuất
          </h2>
          <span className="text-xs text-gray-500">Đã cập nhật theo thuật toán AI</span>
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
