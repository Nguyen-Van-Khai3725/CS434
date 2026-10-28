import React from 'react';
import { UtensilsCrossed, Heart, GraduationCap, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-orange-100 mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-gray-900">F&B Delights</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Hệ thống kinh doanh đồ ăn - thức uống trực tuyến thông minh tích hợp giải thuật gợi ý món ăn yêu thích cá nhân hóa cho từng khách hàng.
            </p>
          </div>

          {/* Academic Info */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-brand-600" />
              Thông tin đồ án
            </h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Môn: <strong>CS 403 C - Công nghệ phần mềm</strong></li>
              <li>Trường: <strong>Đại học Duy Tân</strong></li>
              <li>GVHD: <strong>ThS. Nguyễn Quang Ánh</strong></li>
              <li>Quy trình: <strong>Mô hình Thác nước (Waterfall)</strong></li>
            </ul>
          </div>

          {/* Team Members */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Thành viên thực hiện
            </h4>
            <ul className="text-sm text-gray-600 space-y-1.5">
              <li className="font-semibold text-brand-600">1. Huỳnh Tấn Lộc (Trưởng nhóm)</li>
              <li>2. Trần Tiến Đạt</li>
              <li>3. Lê Minh Huy</li>
              <li>4. Nguyễn Văn Quốc Hùng</li>
              <li>5. Nguyễn Văn Khải</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
              Liên hệ hỗ trợ
            </h4>
            <ul className="text-sm text-gray-600 space-y-2.5">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                <span>254 Nguyễn Văn Linh, Đà Nẵng</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                <span>0378 052 448</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                <span>tanlocsan2k5@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 CS403C F&B Online Store. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Xây dựng với <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> bằng React 18, Vite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

