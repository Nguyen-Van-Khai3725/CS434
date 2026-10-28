import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('khachhang@fnb.vn');
  const [password, setPassword] = useState('Customer@123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Vui lòng nhập đầy đủ email và mật khẩu');
      return;
    }

    let role = 'KhachHang';
    if (email.includes('admin')) role = 'QuanTriVien';
    else if (email.includes('staff')) role = 'NhanVien';

    onLoginSuccess({
      email,
      role,
      name: role === 'QuanTriVien' ? 'Huỳnh Tấn Lộc (Admin)' : role === 'NhanVien' ? 'Trần Tiến Đạt' : 'Nguyễn Văn Khách'
    });

    if (role === 'QuanTriVien') navigate('/admin');
    else if (role === 'NhanVien') navigate('/staff');
    else navigate('/');
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white rounded-3xl p-8 border border-orange-100 shadow-xl space-y-6 animate-scale-up">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center mx-auto shadow-md shadow-brand-500/20">
          <UtensilsCrossed className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Đăng Nhập Tài Khoản</h2>
        <p className="text-xs text-gray-400">Website Kinh Doanh Đồ Ăn Thức Uống F&B</p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="font-bold text-gray-700 block mb-1">Email đăng nhập</label>
          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="name@fnb.vn"
            />
            <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="font-bold text-gray-700">Mật khẩu</label>
            <span className="text-brand-600 hover:underline cursor-pointer">Quên mật khẩu?</span>
          </div>
          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="••••••••"
            />
            <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm transition-all shadow-md shadow-brand-500/25 flex items-center justify-center gap-2"
        >
          Đăng Nhập
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Quick Test Accounts */}
      <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-100 text-[11px] space-y-1 text-gray-600">
        <span className="font-bold text-brand-700 block mb-1">Tài khoản mẫu kiểm thử nhanh:</span>
        <div className="cursor-pointer hover:text-brand-600" onClick={() => { setEmail('khachhang@fnb.vn'); setPassword('Customer@123'); }}>
          • <strong>Khách hàng:</strong> khachhang@fnb.vn | Customer@123
        </div>
        <div className="cursor-pointer hover:text-brand-600" onClick={() => { setEmail('staff@fnb.vn'); setPassword('Staff@123'); }}>
          • <strong>Nhân viên:</strong> staff@fnb.vn | Staff@123
        </div>
        <div className="cursor-pointer hover:text-brand-600" onClick={() => { setEmail('admin@fnb.vn'); setPassword('Admin@123'); }}>
          • <strong>Quản trị viên:</strong> admin@fnb.vn | Admin@123
        </div>
      </div>

      <div className="text-center text-xs text-gray-500">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="text-brand-600 font-bold hover:underline">
          Đăng ký ngay
        </Link>
      </div>
    </div>
  );
}
