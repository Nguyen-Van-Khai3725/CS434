import React, { useState } from 'react';
import {
  ClipboardCheck,
  Check,
  Truck,
  CheckCircle2,
  Clock,
  CalendarCheck,
  ChefHat,
  Search,
  AlertCircle,
  Phone,
  MapPin,
  Flame
} from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';

export default function StaffDashboard({
  orders,
  onUpdateOrderStatus,
  timesheets,
  onClockIn,
  activeStaffTab = 'orders'
}) {
  const [orderFilter, setOrderFilter] = useState('ALL');
  const [searchOrder, setSearchOrder] = useState('');

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.MaDonHang.toString().includes(searchOrder) ||
      o.HoVaTen.toLowerCase().includes(searchOrder.toLowerCase()) ||
      o.SoDienThoai.includes(searchOrder);

    if (!matchSearch) return false;
    if (orderFilter === 'ALL') return true;
    if (orderFilter === 'PENDING') return o.TrangThaiDonHang === 'ChoXuLy';
    if (orderFilter === 'PREPARING') return o.TrangThaiDonHang === 'DangCheBien';
    if (orderFilter === 'DELIVERING') return o.TrangThaiDonHang === 'DangGiao';
    if (orderFilter === 'COMPLETED') return o.TrangThaiDonHang === 'HoanThanh';
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Tab: Orders & Pipeline */}
      {activeStaffTab === 'orders' && (
        <div className="space-y-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                onClick={() => setOrderFilter('ALL')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  orderFilter === 'ALL'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Tất cả ({orders.length})
              </button>
              <button
                onClick={() => setOrderFilter('PENDING')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  orderFilter === 'PENDING'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Chờ duyệt ({orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length})
              </button>
              <button
                onClick={() => setOrderFilter('PREPARING')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  orderFilter === 'PREPARING'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Đang pha chế ({orders.filter(o => o.TrangThaiDonHang === 'DangCheBien').length})
              </button>
              <button
                onClick={() => setOrderFilter('DELIVERING')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  orderFilter === 'DELIVERING'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Đang giao ({orders.filter(o => o.TrangThaiDonHang === 'DangGiao').length})
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={searchOrder}
                onChange={(e) => setSearchOrder(e.target.value)}
                placeholder="Tìm mã đơn, tên khách, SĐT..."
                className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-60 font-medium"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Orders Cards List */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-dashed border-slate-200 shadow-xs">
                <ClipboardCheck className="w-12 h-12 mx-auto mb-3 text-indigo-300" />
                <p className="font-extrabold text-slate-700 text-base">Không có đơn hàng nào cần xử lý</p>
                <p className="text-xs text-slate-400 mt-1">Các đơn hàng mới sẽ xuất hiện ngay khi khách hàng nhấn đặt món.</p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const isPending = order.TrangThaiDonHang === 'ChoXuLy';
                const isPreparing = order.TrangThaiDonHang === 'DangCheBien';
                const isDelivering = order.TrangThaiDonHang === 'DangGiao';
                const isCompleted = order.TrangThaiDonHang === 'HoanThanh';

                return (
                  <div
                    key={order.MaDonHang}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow space-y-4"
                  >
                    {/* Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-base">
                            Đơn hàng #{order.MaDonHang}
                          </span>
                          <span className="text-xs text-slate-400">• {formatDate(order.NgayDat)}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mt-1">
                          <span className="font-bold text-slate-900">{order.HoVaTen}</span>
                          <span>({order.SoDienThoai})</span>
                          <span>•</span>
                          <span className="text-slate-500">{order.DiaChiGiao}</span>
                        </div>
                        {order.GhiChuDonHang && (
                          <p className="text-xs text-amber-600 font-bold italic mt-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 inline-block">
                            Ghi chú từ khách: "{order.GhiChuDonHang}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-black border ${
                          isPending ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          isPreparing ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                          isDelivering ? 'bg-orange-50 text-orange-700 border-orange-200' :
                          isCompleted ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          'bg-slate-50 text-slate-700 border-slate-200'
                        }`}>
                          {order.TrangThaiDonHang}
                        </span>
                      </div>
                    </div>

                    {/* Order Items Breakdown */}
                    <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-100 text-xs">
                      {(order.ChiTiet || []).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <div>
                            <span className="font-black text-indigo-600">{item.SoLuong}x</span>{' '}
                            <span className="font-bold text-slate-800">{item.TenSanPham}</span>
                            {item.TenKichThuoc && (
                              <span className="text-[11px] text-slate-400 ml-1.5 font-medium">({item.TenKichThuoc})</span>
                            )}
                          </div>
                          <span className="font-black text-slate-800">
                            {formatVND(item.ThanhTien || item.DonGia * item.SoLuong)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Actions and Next Step Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="text-xs text-slate-500">
                        Tổng thu: <strong className="text-base font-black text-brand-600">{formatVND(order.TongThanhToan)}</strong>{' '}
                        ({order.PhuongThucThanhToan === 'TienMat' ? 'Thu tiền mặt COD' : 'Đã chuyển khoản online'})
                      </div>

                      <div className="flex items-center gap-2.5">
                        {isPending && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangCheBien')}
                            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-indigo-600/20 active:scale-95 transition-all"
                          >
                            <ChefHat className="w-4 h-4" />
                            Tiếp Nhận & Bắt Đầu Pha Chế
                          </button>
                        )}

                        {isPreparing && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangGiao')}
                            className="px-4 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-orange-600/20 active:scale-95 transition-all"
                          >
                            <Truck className="w-4 h-4" />
                            Chế Biến Xong • Bàn Giao Shipper
                          </button>
                        )}

                        {isDelivering && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.MaDonHang, 'HoanThanh')}
                            className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Xác Nhận Đã Giao Thành Công
                          </button>
                        )}

                        {isCompleted && (
                          <span className="text-xs text-emerald-600 font-black flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4" />
                            Đơn đã hoàn tất phục vụ
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Tab: Delivery Dispatch */}
      {activeStaffTab === 'delivery' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 text-brand-600 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base">
                Quản Lý Vận Chuyển & Tài Xế (Bang GiaoHang)
              </h3>
              <p className="text-xs text-slate-400">
                Tích hợp giả lập API Lalamove điều phối tài xế giao hàng
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-2xl">Mã đơn</th>
                  <th className="py-3 px-4">Mã vận đơn Lalamove</th>
                  <th className="py-3 px-4">Tài xế phụ trách</th>
                  <th className="py-3 px-4">Trạng thái vận chuyển</th>
                  <th className="py-3 px-4 rounded-r-2xl">Địa chỉ giao</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o.MaDonHang} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-black text-slate-900">#{o.MaDonHang}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-brand-600">{o.MaVanDon || 'LALA_SHIP_PENDING'}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{o.TenTaiXe || 'Lê Hữu Phúc (0905876321)'}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 font-bold text-[11px]">
                        {o.TrangThaiDonHang === 'DangGiao' ? 'Đang giao hàng' : o.TrangThaiDonHang === 'HoanThanh' ? 'Giao thành công' : 'Đang chuẩn bị'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 truncate max-w-xs">{o.DiaChiGiao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Attendance & Timesheet */}
      {activeStaffTab === 'attendance' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">
                  Lịch Chấm Công Nhân Viên (Bang ChamCong)
                </h3>
                <p className="text-xs text-slate-400">
                  Nhân viên: <strong>Trần Tiến Đạt</strong> - Pha chế & Vận hành quầy
                </p>
              </div>
            </div>

            <button
              onClick={onClockIn}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-indigo-600/25 active:scale-95 transition-all"
            >
              <Clock className="w-4 h-4" />
              Điểm Danh Vào Ca Hôm Nay
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-2xl">Mã chấm công</th>
                  <th className="py-3 px-4">Ngày làm việc</th>
                  <th className="py-3 px-4">Giờ vào</th>
                  <th className="py-3 px-4">Giờ ra</th>
                  <th className="py-3 px-4">Số công</th>
                  <th className="py-3 px-4">Tình trạng</th>
                  <th className="py-3 px-4 rounded-r-2xl">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {timesheets.map((t) => (
                  <tr key={t.MaChamCong} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-black text-slate-900">#{t.MaChamCong}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{t.NgayLamViec}</td>
                    <td className="py-3.5 px-4 font-mono">{t.GioVao}</td>
                    <td className="py-3.5 px-4 font-mono">{t.GioRa}</td>
                    <td className="py-3.5 px-4 font-black text-indigo-600">{t.SoCong} công</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 text-[11px]">
                        {t.TinhTrang}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{t.GhiChu || '-'}</td>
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
