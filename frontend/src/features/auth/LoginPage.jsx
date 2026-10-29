import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UtensilsCrossed,
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff
} from 'lucide-react';

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Valid credentials mapping
  const systemAccounts = [
    { email: 'admin@fnb.vn', pass: 'Admin@123', role: 'QuanTriVien', name: 'Huỳnh Tấn Lộc (Admin)' },
    { email: 'staff@fnb.vn', pass: 'Staff@123', role: 'NhanVien', name: 'Trần Tiến Đạt (Pha Chế)' },
    { email: 'khachhang@fnb.vn', pass: 'Customer@123', role: 'KhachHang', name: 'Nguyễn Văn Khách' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password;

    if (!cleanEmail || !cleanPass) {
      setError('Vui lòng nhập đầy đủ Email và Mật khẩu.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      // Check against standard system accounts
      const matched = systemAccounts.find(
        (acc) => acc.email.toLowerCase() === cleanEmail && acc.pass === cleanPass
      );

      if (matched) {
        onLoginSuccess({
          email: matched.email,
          role: matched.role,
          name: matched.name
        });

        if (matched.role === 'QuanTriVien') navigate('/admin');
        else if (matched.role === 'NhanVien') navigate('/staff');
        else navigate('/');
        return;
      }

      // Check registered customer or general login
      if (cleanPass.length >= 6) {
        onLoginSuccess({
          email: cleanEmail,
          role: 'KhachHang',
          name: cleanEmail.split('@')[0]
        });
        navigate('/');
        return;
      }

      setError('Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.');
    }, 400);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Top Gradient Stripe */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-500 via-orange-500 to-amber-400" />

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 text-white flex items-center justify-center mx-auto shadow-lg shadow-brand-500/25">
            <UtensilsCrossed className="w-7 h-7 stroke-[2.2]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Đăng Nhập Hệ Thống
          </h1>
          <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto">
            Chào mừng bạn đến với Website kinh doanh đồ ăn - thức uống F&B Delights CS403C
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-bold leading-relaxed animate-shake">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1.5">
              Email tài khoản
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3.5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium text-slate-800 placeholder-slate-400 transition-all"
                placeholder="Nhập email của bạn..."
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="font-bold text-slate-700">Mật khẩu</label>
              <Link
                to="/forgot-password"
                className="text-brand-600 hover:text-brand-700 hover:underline font-bold text-[11px] transition-colors"
              >
                Quên mật khẩu?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium text-slate-800 placeholder-slate-400 transition-all"
                placeholder="••••••••"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <span>Đang kiểm tra...</span>
            ) : (
              <>
                <span>Đăng Nhập Ngay</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-brand-600 font-black hover:underline">
            Đăng ký khách hàng mới
          </Link>
        </div>

      </div>
    </div>
  );
}
