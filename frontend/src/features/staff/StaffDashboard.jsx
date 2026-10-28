import React, { useState } from 'react';
import { ClipboardList, Check, Truck, CheckCircle2, Clock, CalendarCheck } from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';

export default function StaffDashboard({ orders, onUpdateOrderStatus, timesheets, onClockIn }) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'attendance'

  return (
    <div className="space-y-6">
      
      {/* Title & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Cổng Vận Hành Đơn Hàng & Điểm Danh Nhân Viên
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Xử lý và cập nhật tiến độ đơn theo luồng nghiệp vụ Báo cáo mục 2.3.9 & 2.3.12
          </p>
        </div>

        <div className="flex bg-gray-200 p-1 rounded-xl text-xs font-bold text-gray-600">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'orders' ? 'bg-white text-indigo-600 shadow-sm' : 'hover:text-gray-900'
            }`}
          >
            Đơn Đặt Món ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'attendance' ? 'bg-white text-indigo-600 shadow-sm' : 'hover:text-gray-900'
            }`}
          >
            Chấm Công Ca Làm
          </button>
        </div>
      </div>

      {/* Tab 1: Orders Approval & Status Pipeline */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.MaDonHang}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 text-base">Đơn #{order.MaDonHang}</span>
                    <span className="text-xs text-gray-400">• {formatDate(order.NgayDat)}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Khách: <strong>{order.HoVaTen}</strong> ({order.SoDienThoai}) - {order.DiaChiGiao}
                  </p>
                  {order.GhiChuDonHang && (
                    <p className="text-xs text-amber-600 italic mt-0.5">
                      Ghi chú: "{order.GhiChuDonHang}"
                    </p>
                  )}
                </div>

                <span className="text-xs px-3 py-1 rounded-full font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {order.TrangThaiDonHang}
                </span>
              </div>

              {/* Items in order */}
              <div className="space-y-1.5 text-xs text-gray-700">
                {(order.ChiTiet || []).map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      <strong className="text-indigo-600">{item.SoLuong}x</strong> {item.TenSanPham}{' '}
                      {item.TenKichThuoc && `(${item.TenKichThuoc})`}
                    </span>
                    <span className="font-semibold">{formatVND(item.ThanhTien || item.DonGia * item.SoLuong)}</span>
                  </div>
                ))}
              </div>

              {/* Progress Buttons */}
              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-gray-500">
                  Tổng tiền: <strong className="text-sm font-extrabold text-brand-600">{formatVND(order.TongThanhToan)}</strong>{' '}
                  ({order.PhuongThucThanhToan === 'TienMat' ? 'Thu COD' : 'Đã CK'})
                </div>

                <div className="flex items-center gap-2">
                  {order.TrangThaiDonHang === 'ChoXuLy' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangCheBien')}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      Duyệt & Chế Biến Món
                    </button>
                  )}

                  {order.TrangThaiDonHang === 'DangCheBien' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangGiao')}
                      className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Truck className="w-4 h-4" />
                      Bàn Giao Cho Tài Xế
                    </button>
                  )}

                  {order.TrangThaiDonHang === 'DangGiao' && (
                    <button
                      onClick={() => onUpdateOrderStatus(order.MaDonHang, 'HoanThanh')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Xác Nhận Đã Giao Xong
                    </button>
                  )}

                  {order.TrangThaiDonHang === 'HoanThanh' && (
                    <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Đơn hàng đã hoàn thành
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Attendance & Timesheet */}
      {activeTab === 'attendance' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-indigo-600" />
                Lịch Chấm Công Tháng 10/2026
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Nhân viên: <strong>Trần Tiến Đạt</strong> - Vị trí: Pha chế & Quản lý ca
              </p>
            </div>

            <button
              onClick={onClockIn}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
            >
              <Clock className="w-4 h-4" />
              Điểm Danh Vào Ca Hôm Nay
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 text-gray-700 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Mã chấm công</th>
                  <th className="py-3 px-4">Ngày làm việc</th>
                  <th className="py-3 px-4">Giờ vào</th>
                  <th className="py-3 px-4">Giờ ra</th>
                  <th className="py-3 px-4">Số công</th>
                  <th className="py-3 px-4">Tình trạng</th>
                  <th className="py-3 px-4 rounded-r-xl">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {timesheets.map((t) => (
                  <tr key={t.MaChamCong} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-bold text-gray-900">#{t.MaChamCong}</td>
                    <td className="py-3 px-4 font-medium">{t.NgayLamViec}</td>
                    <td className="py-3 px-4">{t.GioVao}</td>
                    <td className="py-3 px-4">{t.GioRa}</td>
                    <td className="py-3 px-4 font-bold text-indigo-600">{t.SoCong}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                        {t.TinhTrang}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-500">{t.GhiChu || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
