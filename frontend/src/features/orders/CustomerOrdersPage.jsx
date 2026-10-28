import React, { useState } from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  AlertCircle,
  Phone,
  ChefHat,
  ChevronRight
} from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';

export default function CustomerOrdersPage({ orders, onCancelOrder }) {
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    if (filterStatus === 'ALL') return true;
    if (filterStatus === 'PENDING') return ['ChoXuLy', 'DaXacNhan', 'DangCheBien'].includes(o.TrangThaiDonHang);
    if (filterStatus === 'DELIVERING') return o.TrangThaiDonHang === 'DangGiao';
    if (filterStatus === 'COMPLETED') return o.TrangThaiDonHang === 'HoanThanh';
    if (filterStatus === 'CANCELLED') return o.TrangThaiDonHang === 'DaHuy';
    return true;
  });

  // Status badge config
  const getStatusBadge = (status) => {
    switch (status) {
      case 'ChoXuLy':
        return {
          label: 'Chờ Quán Xác Nhận',
          bg: 'bg-amber-50 text-amber-700 border-amber-200',
          step: 1,
          icon: Clock
        };
      case 'DaXacNhan':
      case 'DangCheBien':
        return {
          label: 'Đang Pha Chế / Nấu Nướng',
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          step: 2,
          icon: ChefHat
        };
      case 'DangGiao':
        return {
          label: 'Shipper Đang Giao Hàng',
          bg: 'bg-orange-50 text-orange-700 border-orange-200',
          step: 3,
          icon: Truck
        };
      case 'HoanThanh':
        return {
          label: 'Đã Giao Thành Công',
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          step: 4,
          icon: CheckCircle2
        };
      case 'DaHuy':
        return {
          label: 'Đơn Hàng Đã Hủy',
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          step: 0,
          icon: XCircle
        };
      default:
        return {
          label: status,
          bg: 'bg-slate-50 text-slate-700 border-slate-200',
          step: 1,
          icon: Clock
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Lịch Sử Đơn Đặt Hàng Của Bạn
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Theo dõi tiến trình chế biến và trạng thái giao nhận trực tiếp từ cửa hàng
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex bg-slate-200/70 p-1 rounded-2xl text-xs font-bold text-slate-600 overflow-x-auto">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              filterStatus === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            Tất cả ({orders.length})
          </button>
          <button
            onClick={() => setFilterStatus('PENDING')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              filterStatus === 'PENDING' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            Đang chế biến
          </button>
          <button
            onClick={() => setFilterStatus('DELIVERING')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              filterStatus === 'DELIVERING' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            Đang giao
          </button>
          <button
            onClick={() => setFilterStatus('COMPLETED')}
            className={`px-3 py-1.5 rounded-xl transition-all ${
              filterStatus === 'COMPLETED' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            Đã nhận
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-dashed border-slate-200 shadow-xs space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-orange-50 text-orange-400 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <p className="font-extrabold text-slate-700 text-base">Không có đơn hàng nào trong mục này</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Hãy khám phá các món ăn, thức uống hấp dẫn tại thực đơn và đặt ngay món yêu thích nhé!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map((order) => {
            const statusConfig = getStatusBadge(order.TrangThaiDonHang);
            const StatusIcon = statusConfig.icon;
            const currentStep = statusConfig.step;

            return (
              <div
                key={order.MaDonHang}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-900 text-base">
                        Đơn Hàng #{order.MaDonHang}
                      </span>
                      <span className="text-xs text-slate-400">• {formatDate(order.NgayDat)}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Giao tới: <span className="font-semibold text-slate-700">{order.DiaChiGiao}</span>
                    </p>
                  </div>

                  <div className={`px-3.5 py-1.5 rounded-full text-xs font-black border flex items-center gap-1.5 shadow-2xs ${statusConfig.bg}`}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {statusConfig.label}
                  </div>
                </div>

                {/* Tracking Progress Bar (If not cancelled) */}
                {order.TrangThaiDonHang !== 'DaHuy' && (
                  <div className="py-2">
                    <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold">
                      <div className={currentStep >= 1 ? 'text-brand-600' : 'text-slate-300'}>
                        1. Chờ Xác Nhận
                      </div>
                      <div className={currentStep >= 2 ? 'text-brand-600' : 'text-slate-300'}>
                        2. Đang Pha Chế
                      </div>
                      <div className={currentStep >= 3 ? 'text-brand-600' : 'text-slate-300'}>
                        3. Đang Giao Hàng
                      </div>
                      <div className={currentStep >= 4 ? 'text-emerald-600 font-black' : 'text-slate-300'}>
                        4. Giao Thành Công
                      </div>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
                      <div
                        className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 transition-all duration-500 rounded-full"
                        style={{ width: `${(currentStep / 4) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Items in order */}
                <div className="space-y-2 bg-slate-50/60 p-4 rounded-2xl border border-slate-100">
                  {(order.ChiTiet || []).map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs sm:text-sm">
                      <div>
                        <span className="font-black text-brand-600">{item.SoLuong}x</span>{' '}
                        <span className="font-bold text-slate-800">{item.TenSanPham}</span>
                        {item.TenKichThuoc && (
                          <span className="text-[11px] text-slate-400 ml-1.5 font-medium">({item.TenKichThuoc})</span>
                        )}
                      </div>
                      <span className="font-black text-slate-800">
                        {formatVND(item.ThanhTien || (item.DonGia * item.SoLuong))}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Delivery & Shipper Info */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-500">
                  <div className="space-y-1">
                    <div>
                      Thanh toán: <strong className="text-slate-800 font-bold">
                        {order.PhuongThucThanhToan === 'TienMat' ? 'Tiền mặt khi nhận hàng (COD)' : 'Chuyển khoản trực tuyến'}
                      </strong>{' '}
                      ({order.TrangThaiThanhToan === 'DaThanhToan' ? 'Đã thanh toán' : 'Chưa thanh toán'})
                    </div>

                    {order.MaVanDon && (
                      <div className="flex items-center gap-2">
                        <span>Mã vận đơn: <strong className="text-brand-600 font-mono font-bold">{order.MaVanDon}</strong></span>
                        {order.TenTaiXe && <span>• Tài xế: <strong className="text-slate-800 font-bold">{order.TenTaiXe}</strong></span>}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Tổng tiền</span>
                      <span className="text-lg font-black text-brand-600">
                        {formatVND(order.TongThanhToan)}
                      </span>
                    </div>

                    {order.TrangThaiDonHang === 'ChoXuLy' && (
                      <button
                        onClick={() => onCancelOrder(order.MaDonHang)}
                        className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-black transition-colors"
                      >
                        Hủy Đơn Hàng
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
