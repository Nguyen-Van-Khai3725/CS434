import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { UtensilsCrossed, Lock, Mail, User, Phone, ArrowRight } from 'lucide-react';

export default function RegisterPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/access/register', {
        HoVaTen: fullName.trim(),
        Email: email.trim(),
        MatKhau: password,
        SoDienThoai: phone.trim()
      });

      if (res.data && res.data.success) {
        // Tự động đăng nhập lấy token JWT từ MySQL
        const loginRes = await api.post('/access/login', {
          Email: email.trim(),
          MatKhau: password
        });

        if (loginRes.data && loginRes.data.success) {
          const { user, token } = loginRes.data.data;
          if (token) localStorage.setItem('fnb_token', token);
          onLoginSuccess({
            email: user.Email,
            role: user.VaiTro,
            name: user.HoVaTen,
            id: user.MaNguoiDung
          });
          navigate('/');
          return;
        }
      }
    } catch (err) {
      if (!err.response) {
        setError('Không thể kết nối đến máy chủ Backend. Vui lòng bấm tổ hợp phím Ctrl + F5 để làm mới bộ nhớ đệm trình duyệt!');
      } else {
        setError(err.response?.data?.message || 'Đăng ký không thành công. Email này có thể đã được sử dụng.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white rounded-3xl p-8 border border-orange-100 shadow-xl space-y-6 animate-scale-up">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center mx-auto shadow-md shadow-brand-500/20">
          <UtensilsCrossed className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Đăng Ký Tài Khoản</h2>
        <p className="text-xs text-gray-400">Tham gia trải nghiệm ẩm thực tiện lợi tại F&B Store</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-bold leading-relaxed">
          {error}
        </div>
      )}

      <form onSubmit={handleRegister} className="space-y-4 text-xs">
        <div>
          <label className="font-bold text-gray-700 block mb-1">Họ và tên</label>
          <div className="relative">
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="Nguyễn Văn A"
            />
            <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div>
          <label className="font-bold text-gray-700 block mb-1">Email</label>
          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="email@gmail.com"
            />
            <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div>
          <label className="font-bold text-gray-700 block mb-1">Số điện thoại</label>
          <div className="relative">
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="0912345678"
            />
            <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div>
          <label className="font-bold text-gray-700 block mb-1">Mật khẩu</label>
          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
              placeholder="Tối thiểu 6 ký tự"
            />
            <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm transition-all shadow-md shadow-brand-500/25 flex items-center justify-center gap-2"
        >
          Hoàn Tất Đăng Ký
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="text-center text-xs text-gray-500">
        Đã có tài khoản?{' '}
        <Link to="/login" className="text-brand-600 font-bold hover:underline">
          Đăng nhập ngay
        </Link>
      </div>
    </div>
  );
}

