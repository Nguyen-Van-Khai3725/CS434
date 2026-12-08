import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
  UtensilsCrossed,
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  X,
  ShieldCheck,
  UserCheck,
  ShoppingBag
} from 'lucide-react';

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState(() => {
    return localStorage.getItem('fnb_last_email') || 'jerryhlgame@gmail.com';
  });
  const [password, setPassword] = useState(() => {
    return localStorage.getItem('fnb_last_pass') || 'Customer@123';
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  // Preset accounts reference from taikhoan.md & user account
  const systemAccounts = [
    { email: 'admin@fnb.vn', pass: 'Admin@123', role: 'QuanTriVien', name: 'Huỳnh Tấn Lộc (Admin)' },
    { email: 'staff@fnb.vn', pass: 'Staff@123', role: 'NhanVien', name: 'Trần Tiến Đạt (Pha Chế)' },
    { email: 'khachhang@fnb.vn', pass: 'Customer@123', role: 'KhachHang', name: 'Nguyễn Văn Khách' },
    { email: 'jerryhlgame@gmail.com', pass: 'Customer@123', role: 'KhachHang', name: 'loc (Tài Khoản Của Bạn)' },
  ];

  const executeLogin = async (targetEmail, targetPass) => {
    setError('');
    let cleanEmail = (targetEmail || '').trim();
    const cleanPass = targetPass;

    if (!cleanEmail || !cleanPass) {
      setError('Vui lòng nhập đầy đủ Email và Mật khẩu.');
      return;
    }

    // Hỗ trợ alias ngắn gọn: admin, staff, khachhang
    if (cleanEmail.toLowerCase() === 'admin' || cleanEmail.toLowerCase() === 'quantri') cleanEmail = 'admin@fnb.vn';
    if (cleanEmail.toLowerCase() === 'staff' || cleanEmail.toLowerCase() === 'nhanvien') cleanEmail = 'staff@fnb.vn';
    if (cleanEmail.toLowerCase() === 'khachhang' || cleanEmail.toLowerCase() === 'customer') cleanEmail = 'khachhang@fnb.vn';

    setIsLoading(true);

    try {
      // Xác thực trực tiếp qua CSDL MySQL Backend (/api/access/login)
      const res = await api.post('/access/login', {
        Email: cleanEmail,
        MatKhau: cleanPass
      });

      if (res.data && res.data.success) {
        const { user, token } = res.data.data;
        if (token) {
          localStorage.setItem('fnb_token', token);
        }
        localStorage.setItem('fnb_last_email', cleanEmail);
        localStorage.setItem('fnb_last_pass', cleanPass);

        onLoginSuccess({
          email: user.Email,
          role: user.VaiTro,
          name: user.HoVaTen,
          id: user.MaNguoiDung,
          phone: user.SoDienThoai
        });

        if (user.VaiTro === 'QuanTriVien') navigate('/admin');
        else if (user.VaiTro === 'NhanVien') navigate('/staff');
        else navigate('/');
        return;
      } else {
        setError(res.data?.message || 'Tài khoản hoặc mật khẩu không chính xác.');
      }
    } catch (err) {
      if (!err.response) {
        setError('Đang kết nối lại Backend... Vui lòng bấm Đăng Nhập lại sau 2 giây.');
      } else {
        const errMsg = err.response?.data?.message || 'Tài khoản hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.';
        setError(errMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeLogin(email, password);
  };

  return (
    <>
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
              Chào mừng bạn đến với Website kinh doanh đồ ăn - thức uống F&B Store CS403C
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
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

          {/* Footer Link to Register & Help modal trigger */}
          <div className="pt-2 border-t border-slate-100 space-y-2 text-center text-xs text-slate-500 font-medium">
            <div>
              Chưa có tài khoản?{' '}
              <Link to="/register" className="text-brand-600 font-black hover:underline">
                Đăng ký khách hàng mới
              </Link>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowAccountModal(true)}
                className="text-[11px] text-slate-400 hover:text-brand-600 font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-brand-500" />
                <span>Xem tài khoản mẫu hệ thống (taikhoan.md)</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Account Info Modal (Khớp với tệp taikhoan.md) */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-orange-100 space-y-5 animate-scale-up relative">
            <div className="flex items-center justify-between border-b border-orange-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-brand-600 flex items-center justify-center border border-orange-200">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-base">Tài Khoản Mẫu (taikhoan.md)</h3>
                  <p className="text-[11px] text-slate-400">Danh sách tài khoản kiểm thử theo đúng phân quyền</p>
                </div>
              </div>
              <button
                onClick={() => setShowAccountModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-[11px] text-brand-600 font-bold bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-200/60">
                💡 Mẹo: Nhấp trực tiếp vào bất kỳ tài khoản nào bên dưới để tự động điền Email & Mật khẩu vào form!
              </p>

              {systemAccounts.map((acc) => {
                const isAdm = acc.role === 'QuanTriVien';
                const isStf = acc.role === 'NhanVien';
                return (
                  <div
                    key={acc.email}
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(acc.pass);
                      setShowAccountModal(false);
                      setError('');
                    }}
                    className="p-3.5 rounded-2xl bg-orange-50/40 hover:bg-orange-100/70 border border-orange-200/80 hover:border-brand-500 space-y-1.5 cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] group"
                    title="Nhấp để tự động điền tài khoản này"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-slate-900 flex items-center gap-1.5 text-xs group-hover:text-brand-600 transition-colors">
                        {isAdm && <ShieldCheck className="w-4 h-4 text-brand-500" />}
                        {isStf && <UserCheck className="w-4 h-4 text-amber-500" />}
                        {!isAdm && !isStf && <ShoppingBag className="w-4 h-4 text-orange-500" />}
                        {acc.name}
                      </span>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white text-brand-700 border border-orange-200 shadow-2xs">
                        {isAdm ? 'Quản Trị Viên' : isStf ? 'Nhân Viên' : 'Khách Hàng'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-slate-600 pt-0.5 font-medium">
                      <div>Email: <strong className="text-slate-900 group-hover:text-brand-600">{acc.email}</strong></div>
                      <div>Mật khẩu: <code className="bg-white px-2 py-0.5 rounded border border-orange-200 font-mono text-brand-600 font-bold">{acc.pass}</code></div>
                    </div>
                  </div>
                );
              })}

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 space-y-1">
                <div>• <strong>Mã OTP thử nghiệm (Quên mật khẩu):</strong> <code className="font-mono text-brand-600 font-bold">123456</code></div>
                <div>• Chi tiết tài liệu phân quyền lưu trữ tại tệp: <code className="text-slate-800 font-bold">taikhoan.md</code></div>
              </div>
            </div>

            <button
              onClick={() => setShowAccountModal(false)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 text-white font-black text-xs shadow-md shadow-brand-500/20 active:scale-95 transition-all cursor-pointer"
            >
              Đã hiểu & Đóng
            </button>
          </div>
        </div>
      )}
    </>
  );
}
