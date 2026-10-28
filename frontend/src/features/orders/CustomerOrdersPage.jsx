import React from 'react';
import { Package, Clock, CheckCircle2, Truck, XCircle, AlertCircle } from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';

export default function CustomerOrdersPage({ orders, onCancelOrder }) {
  // Status badge config
  const getStatusBadge = (status) => {
    switch (status) {
      case 'ChoXuLy':
        return {
          label: 'Chờ Quán Xác Nhận',
          bg: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: Clock
        };
      case 'DaXacNhan':
        return {
          label: 'Đã Tiếp Nhận',
          bg: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: AlertCircle
        };
      case 'DangCheBien':
        return {
          label: 'Đang Pha Chế / Nấu',
          bg: 'bg-orange-50 text-orange-700 border-orange-200',
          icon: Clock
        };
      case 'DangGiao':
        return {
          label: 'Tài Xế Đang Giao Hàng',
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          icon: Truck
        };
      case 'HoanThanh':
        return {
          label: 'Giao Thành Công',
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: CheckCircle2
        };
      case 'DaHuy':
        return {
          label: 'Đã Hủy Đơn',
          bg: 'bg-red-50 text-red-700 border-red-200',
          icon: XCircle
        };
      default:
        return {
          label: status,
          bg: 'bg-gray-50 text-gray-700 border-gray-200',
          icon: Clock
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          Lịch Sử Đơn Hàng Của Bạn
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Theo dõi tiến độ chế biến và giao nhận món ăn theo thời gian thực
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center text-gray-400 border border-dashed border-gray-200">
          <Package className="w-12 h-12 mx-auto mb-3 text-orange-300" />
          <p className="font-bold text-gray-700 text-base">Bạn chưa có đơn đặt hàng nào</p>
          <p className="text-xs text-gray-400 mt-1">Hãy khám phá thực đơn và đặt ngay món yêu thích nhé!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusConfig = getStatusBadge(order.TrangThaiDonHang);
            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={order.MaDonHang}
                className="bg-white rounded-3xl p-6 border border-orange-100/80 shadow-sm space-y-4"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-gray-900 text-base">
                        Đơn hàng #{order.MaDonHang}
                      </span>
                      <span className="text-xs text-gray-400">• {formatDate(order.NgayDat)}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Giao tới: <span className="font-medium text-gray-700">{order.DiaChiGiao}</span>
                    </p>
                  </div>

                  <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${statusConfig.bg}`}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {statusConfig.label}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2.5">
                  {(order.ChiTiet || []).map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div>
                        <span className="font-bold text-brand-600">{item.SoLuong}x</span>{' '}
                        <span className="font-semibold text-gray-800">{item.TenSanPham}</span>
                        {item.TenKichThuoc && (
                          <span className="text-xs text-gray-400 ml-1.5">({item.TenKichThuoc})</span>
                        )}
                      </div>
                      <span className="font-bold text-gray-700">{formatVND(item.ThanhTien || (item.DonGia * item.SoLuong))}</span>
                    </div>
                  ))}
                </div>

                {/* Footer and Actions */}
                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-gray-500 space-y-0.5">
                    <div>
                      Thanh toán: <span className="font-semibold text-gray-800">
                        {order.PhuongThucThanhToan === 'TienMat' ? 'Tiền mặt khi nhận' : 'Chuyển khoản'}
                      </span>{' '}
                      ({order.TrangThaiThanhToan === 'DaThanhToan' ? 'Đã thanh toán' : 'Chưa thanh toán'})
                    </div>
                    {order.MaVanDon && (
                      <div>
                        Vận đơn: <strong className="text-brand-600">{order.MaVanDon}</strong>{' '}
                        {order.TenTaiXe && `(Tài xế: ${order.TenTaiXe})`}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[11px] text-gray-400 block font-medium">Tổng tiền thanh toán</span>
                      <span className="text-base font-extrabold text-brand-600">
                        {formatVND(order.TongThanhToan)}
                      </span>
                    </div>

                    {order.TrangThaiDonHang === 'ChoXuLy' && (
                      <button
                        onClick={() => onCancelOrder(order.MaDonHang)}
                        className="px-3.5 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors"
                      >
                        Hủy đơn hàng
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
