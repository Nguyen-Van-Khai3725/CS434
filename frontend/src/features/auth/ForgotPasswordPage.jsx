import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  KeyRound,
  RefreshCw,
  Sparkles,
  Eye,
  EyeOff,
  Clock,
  UtensilsCrossed
} from 'lucide-react';

export default function ForgotPasswordPage({ onResetPasswordSuccess }) {
  const navigate = useNavigate();

  // Wizard Steps: 1 = Nhập Email, 2 = Nhập OTP, 3 = Mật Khẩu Mới, 4 = Thành Công
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Suggested test emails for quick 1-click test
  const quickAccounts = [
    { label: 'Admin', email: 'admin@fnb.vn' },
    { label: 'Staff', email: 'staff@fnb.vn' },
    { label: 'Khách Hàng', email: 'khachhang@fnb.vn' },
  ];

  // OTP Countdown Timer
  useEffect(() => {
    let timer;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  // Step 1: Send OTP to Email
  const handleSendOTP = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Vui lòng nhập địa chỉ email tài khoản');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      setCountdown(60);
      setCanResend(false);
      setOtp('123456'); // Auto-fill default test OTP for convenience
    }, 600);
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      setError('Vui lòng nhập mã xác thực OTP 6 số');
      return;
    }
    if (otp.length < 4) {
      setError('Mã OTP không hợp lệ hoặc không đủ độ dài');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 500);
  };

  // Step 3: Set New Password
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setError('Mật khẩu mới phải có tối thiểu 6 ký tự');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (onResetPasswordSuccess) {
        onResetPasswordSuccess(email, newPassword);
      }
      setStep(4);
    }, 600);
  };

  const handleResendOTP = () => {
    if (!canResend) return;
    setCountdown(60);
    setCanResend(false);
    setOtp('123456');
    setError('');
  };

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { label: 'Chưa nhập', color: 'bg-slate-200', width: 'w-0' };
    if (pass.length < 6) return { label: 'Yếu', color: 'bg-rose-500', width: 'w-1/3' };
    if (pass.length < 8) return { label: 'Khá', color: 'bg-amber-500', width: 'w-2/3' };
    return { label: 'Rất mạnh', color: 'bg-emerald-500', width: 'w-full' };
  };

  const strength = getPasswordStrength(newPassword);

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-500 via-orange-500 to-amber-400" />

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-orange-500 text-white flex items-center justify-center mx-auto shadow-md shadow-brand-500/25">
            <KeyRound className="w-6 h-6 stroke-[2.2]" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Khôi Phục Mật Khẩu
          </h2>
          <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto">
            Hệ thống cấp lại mật khẩu an toàn qua mã xác thực OTP gửi đến Email
          </p>
        </div>

        {/* Step Indicator Progress */}
        <div className="flex items-center justify-between px-4 py-2 bg-orange-50/60 rounded-2xl border border-orange-100">
          {[
            { s: 1, label: 'Email' },
            { s: 2, label: 'Xác thực OTP' },
            { s: 3, label: 'Mật khẩu mới' },
          ].map((item, idx) => (
            <div key={item.s} className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                  step >= item.s
                    ? 'bg-brand-500 text-white shadow-2xs'
                    : 'bg-white text-slate-400 border border-slate-200'
                }`}
              >
                {step > item.s ? '✓' : item.s}
              </span>
              <span
                className={`text-[11px] font-bold ${
                  step >= item.s ? 'text-slate-800' : 'text-slate-400'
                } hidden sm:inline`}
              >
                {item.label}
              </span>
              {idx < 2 && <div className="w-4 h-0.5 bg-orange-200" />}
            </div>
          ))}
        </div>

        {/* Error Alert Box */}
        {error && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-bold leading-relaxed animate-shake">
            {error}
          </div>
        )}

        {/* ===================================================================== */}
        {/* STEP 1: NHẬP EMAIL                                                    */}
        {/* ===================================================================== */}
        {step === 1 && (
          <form onSubmit={handleSendOTP} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1.5">
                Nhập địa chỉ Email đã đăng ký
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fnb.vn, staff@fnb.vn, khachhang@fnb.vn..."
                  className="w-full pl-9 pr-3.5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-semibold text-slate-800"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Quick Account Chips */}
            <div>
              <span className="text-[11px] text-slate-400 font-bold block mb-1.5">
                Hoặc chọn nhanh tài khoản hệ thống:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => setEmail(acc.email)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                      email === acc.email
                        ? 'bg-brand-500 text-white border-brand-500 shadow-xs'
                        : 'bg-slate-50 hover:bg-orange-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {acc.label}: {acc.email}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Đang gửi mã...</span>
                </>
              ) : (
                <>
                  <span>Gửi Mã Xác Thực OTP</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </form>
        )}

        {/* ===================================================================== */}
        {/* STEP 2: NHẬP MÃ OTP                                                   */}
        {/* ===================================================================== */}
        {step === 2 && (
          <form onSubmit={handleVerifyOTP} className="space-y-4 text-xs">
            <div className="p-3 rounded-2xl bg-orange-50/80 border border-orange-200/70 text-slate-700 space-y-1">
              <div className="flex items-center gap-2 font-black text-brand-700">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Mã xác thực đã sẵn sàng!</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Hệ thống đã gửi mã OTP đến <strong className="text-slate-800">{email}</strong>.
                Mã xác thực mẫu: <strong className="text-brand-600 bg-white px-2 py-0.5 rounded-md border border-orange-200">123456</strong>
              </p>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1.5">
                Nhập mã OTP 6 số
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full text-center tracking-[0.5em] py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-lg font-black text-brand-600 bg-slate-50"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>
                {canResend ? (
                  <span className="text-slate-600">Chưa nhận được mã?</span>
                ) : (
                  <span className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5" /> Gửi lại sau: <strong>{countdown}s</strong>
                  </span>
                )}
              </span>

              <button
                type="button"
                onClick={handleResendOTP}
                disabled={!canResend}
                className={`font-bold transition-colors ${
                  canResend
                    ? 'text-brand-600 hover:underline cursor-pointer'
                    : 'text-slate-300 cursor-not-allowed'
                }`}
              >
                Gửi lại mã OTP
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="py-3 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-xs shadow-md shadow-brand-500/25 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Xác Nhận OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* ===================================================================== */}
        {/* STEP 3: MẬT KHẨU MỚI                                                  */}
        {/* ===================================================================== */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1.5">
                Mật khẩu mới
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự..."
                  className="w-full pl-9 pr-10 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength bar */}
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300 rounded-full`} />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Độ bảo mật:</span>
                  <span className="font-bold text-slate-700">{strength.label}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1.5">
                Xác nhận mật khẩu mới
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu mới..."
                  className="w-full pl-9 pr-10 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Đang lưu mật khẩu...</span>
                </>
              ) : (
                <>
                  <span>Lưu Mật Khẩu Mới</span>
                  <CheckCircle2 className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* ===================================================================== */}
        {/* STEP 4: HOÀN TẤT THÀNH CÔNG                                           */}
        {/* ===================================================================== */}
        {step === 4 && (
          <div className="text-center py-4 space-y-4 animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/10">
              <CheckCircle2 className="w-9 h-9 stroke-[2.3]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-black text-slate-900 text-xl tracking-tight">
                Đặt Lại Mật Khẩu Thành Công!
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Mật khẩu cho tài khoản <strong className="text-slate-800">{email}</strong> đã được cập nhật thành công.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Đăng Nhập Ngay</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Back to Login Link */}
        {step !== 4 && (
          <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
            Nhớ mật khẩu của bạn?{' '}
            <Link to="/login" className="text-brand-600 font-black hover:underline">
              Đăng nhập tại đây
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
