import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UtensilsCrossed,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  ShoppingBag,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(null);

  // 3 Preset Accounts according to requirements
  const presets = [
    {
      id: 'admin',
      role: 'QuanTriVien',
      title: 'Quản Trị Viên (Admin)',
      email: 'admin@fnb.vn',
      pass: 'Admin@123',
      name: 'Huỳnh Tấn Lộc (Admin)',
      icon: ShieldCheck,
      badge: 'Toàn Quyền Quản Trị',
      color: 'from-brand-600 via-orange-500 to-amber-500',
      border: 'hover:border-brand-500 border-orange-200',
      tagBg: 'bg-orange-50 text-brand-700',
      desc: 'Quản lý toàn bộ menu, danh mục, doanh thu và bảng lương nhân sự'
    },
    {
      id: 'staff',
      role: 'NhanVien',
      title: 'Nhân Viên (Staff)',
      email: 'staff@fnb.vn',
      pass: 'Staff@123',
      name: 'Trần Tiến Đạt (Pha Chế)',
      icon: UserCheck,
      badge: 'Vận Hành & Chấm Công',
      color: 'from-amber-500 to-orange-600',
      border: 'hover:border-amber-500 border-amber-200',
      tagBg: 'bg-amber-50 text-amber-800',
      desc: 'Tiếp nhận đơn hàng, cập nhật vận đơn và chấm công ca làm việc'
    },
    {
      id: 'customer',
      role: 'KhachHang',
      title: 'Khách Hàng (Customer)',
      email: 'khachhang@fnb.vn',
      pass: 'Customer@123',
      name: 'Nguyễn Văn Khách',
      icon: ShoppingBag,
      badge: 'Đặt Món & Nhận Gợi Ý',
      color: 'from-brand-500 to-amber-500',
      border: 'hover:border-brand-500 border-orange-200',
      tagBg: 'bg-orange-50 text-brand-700',
      desc: 'Khám phá thực đơn, tùy chọn size/topping, giỏ hàng và thanh toán'
    }
  ];

  const handleSelectPreset = (p) => {
    setSelectedPreset(p.id);
    setEmail(p.email);
    setPassword(p.pass);
    setError('');

    // Trigger immediate login on 1-click
    setTimeout(() => {
      onLoginSuccess({
        email: p.email,
        role: p.role,
        name: p.name
      });
      if (p.role === 'QuanTriVien') navigate('/admin');
      else if (p.role === 'NhanVien') navigate('/staff');
      else navigate('/');
    }, 150);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Vui lòng nhập đầy đủ email và mật khẩu');
      return;
    }

    // Role check logic
    const matched = presets.find(
      p => p.email.toLowerCase() === email.toLowerCase() && p.pass === password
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
    } else {
      // General customer login fallback
      if (password.length >= 6) {
        onLoginSuccess({
          email,
          role: 'KhachHang',
          name: email.split('@')[0]
        });
        navigate('/');
      } else {
        setError('Mật khẩu không đúng. Vui lòng thử một trong 3 tài khoản mẫu bên dưới.');
      }
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: 1-Click Fast Login Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200/80 px-3 py-1 rounded-full text-xs font-bold text-brand-600">
              <Sparkles className="w-3.5 h-3.5 text-brand-500 fill-brand-500" />
              Đăng nhập 1-Chạm Theo Đúng Phân Quyền
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Chọn Vai Trò Trải Nghiệm Hệ Thống F&B
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Nhấp vào một trong các tài khoản dưới đây để đăng nhập trực tiếp vào không gian làm việc chuyên biệt của vai trò đó:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 pt-2">
            {presets.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedPreset === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  className={`group p-4 rounded-3xl bg-white border-2 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-4 ${p.border} ${
                    isSelected ? 'ring-2 ring-brand-500 shadow-brand-500/10' : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${p.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform shrink-0`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-brand-600 transition-colors truncate">
                        {p.title}
                      </h3>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md shrink-0 ${p.tagBg}`}>
                        {p.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="font-bold text-slate-700">{p.email}</span>
                      <span>•</span>
                      <span className="font-mono text-slate-400">Pass: {p.pass}</span>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                      {p.desc}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-brand-50 text-slate-400 group-hover:text-brand-600 flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Manual Form Box */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-7 border border-slate-200/80 shadow-2xl shadow-slate-200/50 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-500 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Đăng Nhập Thủ Công</h2>
              <p className="text-[11px] text-slate-400">Hoặc nhập email & mật khẩu của bạn</p>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-semibold leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1.5">Email tài khoản</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
                  placeholder="admin@fnb.vn, staff@fnb.vn..."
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
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
                  placeholder="••••••••"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-extrabold text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Đăng Nhập Ngay
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-brand-600 font-bold hover:underline">
              Đăng ký khách hàng mới
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
