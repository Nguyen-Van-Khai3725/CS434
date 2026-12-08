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
  Flame,
  XCircle,
  Coffee,
  Sparkles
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

  // Check if staff has clocked in today
  const todayStr = new Date().toISOString().split('T')[0];
  const hasClockedInToday = timesheets.some(t => t.NgayLamViec === todayStr);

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
    <div className="space-y-6 animate-fade-in">
      
      {/* ===================================================================== */}
      {/* TAB 1: ORDERS & PIPELINE                                             */}
      {/* ===================================================================== */}
      {activeStaffTab === 'orders' && (
        <div className="space-y-6">
          
          {/* Controls Bar - Ghim cố định khi lướt chuột xuống (Sticky Filter Bar theo yêu cầu) */}
          <div className="sticky top-16 sm:top-[4.5rem] z-10 -mx-5 sm:-mx-7 px-5 sm:px-7 pt-1 pb-3 -mt-2 bg-slate-50/95 backdrop-blur-md border-b border-orange-100/70 shadow-2xs transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              {/* Filter Pills - Giữ cố định trên đỉnh khi cuộn chuột */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setOrderFilter('ALL')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    orderFilter === 'ALL'
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-sm font-black'
                      : 'text-slate-600 hover:bg-orange-50 hover:text-brand-600'
                  }`}
                >
                  Tất cả ({orders.length})
                </button>
                <button
                  onClick={() => setOrderFilter('PENDING')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    orderFilter === 'PENDING'
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-sm font-black'
                      : 'text-slate-600 hover:bg-orange-50 hover:text-brand-600'
                  }`}
                >
                  Chờ duyệt ({orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length})
                </button>
                <button
                  onClick={() => setOrderFilter('PREPARING')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    orderFilter === 'PREPARING'
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-sm font-black'
                      : 'text-slate-600 hover:bg-orange-50 hover:text-brand-600'
                  }`}
                >
                  Đang pha chế ({orders.filter(o => o.TrangThaiDonHang === 'DangCheBien').length})
                </button>
                <button
                  onClick={() => setOrderFilter('DELIVERING')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    orderFilter === 'DELIVERING'
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-sm font-black'
                      : 'text-slate-600 hover:bg-orange-50 hover:text-brand-600'
                  }`}
                >
                  Đang giao ({orders.filter(o => o.TrangThaiDonHang === 'DangGiao').length})
                </button>
                <button
                  onClick={() => setOrderFilter('COMPLETED')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    orderFilter === 'COMPLETED'
                      ? 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-sm font-black'
                      : 'text-slate-600 hover:bg-orange-50 hover:text-brand-600'
                  }`}
                >
                  Hoàn thành ({orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length})
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  value={searchOrder}
                  onChange={(e) => setSearchOrder(e.target.value)}
                  placeholder="Tìm mã đơn, tên khách, SĐT..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-60 font-medium"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Orders Cards List */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center text-slate-400 border border-dashed border-slate-200 shadow-xs space-y-3">
                <div className="w-14 h-14 rounded-full bg-orange-50 text-brand-500 flex items-center justify-center mx-auto">
                  <ClipboardCheck className="w-7 h-7" />
                </div>
                <p className="font-extrabold text-slate-700 text-base">Không có đơn hàng nào cần xử lý</p>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Các đơn hàng mới sẽ xuất hiện ngay khi khách hàng nhấn đặt món trực tuyến.
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const isPending = order.TrangThaiDonHang === 'ChoXuLy';
                const isPreparing = order.TrangThaiDonHang === 'DangCheBien';
                const isDelivering = order.TrangThaiDonHang === 'DangGiao';
                const isCompleted = order.TrangThaiDonHang === 'HoanThanh';
                const isCancelled = order.TrangThaiDonHang === 'DaHuy';

                return (
                  <div
                    key={order.MaDonHang}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all space-y-4"
                  >
                    {/* Top Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-base">
                            Đơn hàng #{order.MaDonHang}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">• {formatDate(order.NgayDat)}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mt-1">
                          <span className="font-black text-slate-900">{order.HoVaTen}</span>
                          <span className="font-medium text-slate-500">({order.SoDienThoai})</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                            {order.DiaChiGiao}
                          </span>
                        </div>
                        {order.GhiChuDonHang && (
                          <p className="text-xs text-amber-700 font-bold italic mt-1.5 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200/70 inline-block">
                            Ghi chú từ khách: "{order.GhiChuDonHang}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-black border ${
                          isPending ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          isPreparing ? 'bg-orange-50 text-brand-700 border-orange-200' :
                          isDelivering ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          isCompleted ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          {order.TrangThaiDonHang === 'ChoXuLy' ? 'Chờ Tiếp Nhận' :
                           order.TrangThaiDonHang === 'DangCheBien' ? 'Đang Pha Chế' :
                           order.TrangThaiDonHang === 'DangGiao' ? 'Đang Giao Hàng' :
                           order.TrangThaiDonHang === 'HoanThanh' ? 'Hoàn Thành' : 'Đã Hủy'}
                        </span>
                      </div>
                    </div>

                    {/* Order Items Breakdown */}
                    <div className="space-y-2 bg-orange-50/30 p-4 rounded-2xl border border-orange-100/70 text-xs">
                      {(order.ChiTiet || []).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <div>
                            <span className="font-black text-brand-600 bg-orange-100/80 px-1.5 py-0.5 rounded-md mr-1.5">
                              {item.SoLuong}x
                            </span>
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
                        <span className="font-semibold text-slate-600">
                          ({order.PhuongThucThanhToan === 'TienMat' ? 'Thu tiền mặt COD' : 'Đã chuyển khoản online'})
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {isPending && (
                          <>
                            <button
                              onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DaHuy')}
                              className="px-3.5 py-2.5 rounded-2xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                              title="Hủy đơn hàng nếu hết món"
                            >
                              <XCircle className="w-4 h-4" />
                              Hủy Đơn
                            </button>

                            <button
                              onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangCheBien')}
                              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-brand-500/20 active:scale-95 transition-all cursor-pointer"
                            >
                              <ChefHat className="w-4 h-4" />
                              Tiếp Nhận & Bắt Đầu Pha Chế
                            </button>
                          </>
                        )}

                        {isPreparing && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.MaDonHang, 'DangGiao')}
                            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
                          >
                            <Truck className="w-4 h-4" />
                            Chế Biến Xong • Bàn Giao Shipper
                          </button>
                        )}

                        {isDelivering && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.MaDonHang, 'HoanThanh')}
                            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Xác Nhận Đã Giao Thành Công
                          </button>
                        )}

                        {isCompleted && (
                          <span className="text-xs text-emerald-700 font-black flex items-center gap-1.5 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4" />
                            Đơn đã hoàn tất phục vụ
                          </span>
                        )}

                        {isCancelled && (
                          <span className="text-xs text-rose-600 font-bold flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200">
                            <XCircle className="w-4 h-4" />
                            Đơn hàng đã hủy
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

      {/* ===================================================================== */}
      {/* TAB 2: DELIVERY DISPATCH (ĐIỀU PHỐI GIAO HÀNG)                        */}
      {/* ===================================================================== */}
      {activeStaffTab === 'delivery' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-brand-600 border border-orange-200/60 flex items-center justify-center">
              <Truck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base">
                Quản Lý Vận Chuyển & Tài Xế (Bảng GiaoHang)
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Tích hợp mô phỏng điều phối tài xế giao hàng Lalamove / GrabFood
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-orange-50/95 backdrop-blur-md text-slate-700 font-black uppercase tracking-wider sticky top-0 z-10 shadow-2xs">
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
                  <tr key={o.MaDonHang} className="hover:bg-orange-50/30 transition-colors">
                    <td className="py-3.5 px-4 font-black text-slate-900">#{o.MaDonHang}</td>
                    <td className="py-3.5 px-4 font-mono font-black text-brand-600">{o.MaVanDon || 'LALA_SHIP_2026'}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{o.TenTaiXe || 'Lê Hữu Phúc (0905876321)'}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.8 rounded-full font-black text-[11px] border ${
                        o.TrangThaiDonHang === 'DangGiao'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : o.TrangThaiDonHang === 'HoanThanh'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-orange-50 text-brand-700 border-orange-200'
                      }`}>
                        {o.TrangThaiDonHang === 'DangGiao' ? 'Đang giao hàng' : o.TrangThaiDonHang === 'HoanThanh' ? 'Giao thành công' : 'Đang chuẩn bị'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 truncate max-w-xs">{o.DiaChiGiao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: ATTENDANCE & TIMESHEET (CHẤM CÔNG & ĐIỂM DANH)                 */}
      {/* ===================================================================== */}
      {activeStaffTab === 'attendance' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-50 text-brand-600 border border-orange-200/60 flex items-center justify-center">
                <CalendarCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">
                  Lịch Chấm Công Nhân Viên (Bảng ChamCong)
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Nhân viên: <strong className="text-slate-700 font-black">Trần Tiến Đạt</strong> - Pha chế & Vận hành quầy
                </p>
              </div>
            </div>

            <button
              onClick={onClockIn}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white text-xs font-black flex items-center gap-2 shadow-md shadow-brand-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <Clock className="w-4 h-4 stroke-[2.5]" />
              {hasClockedInToday ? 'Điểm Danh Cập Nhật Ca Hôm Nay' : 'Điểm Danh Vào Ca Hôm Nay'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-orange-50/95 backdrop-blur-md text-slate-700 font-black uppercase tracking-wider sticky top-0 z-10 shadow-2xs">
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
                  <tr key={t.MaChamCong} className="hover:bg-orange-50/30 transition-colors">
                    <td className="py-3.5 px-4 font-black text-slate-900">#{t.MaChamCong}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{t.NgayLamViec}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{t.GioVao}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{t.GioRa}</td>
                    <td className="py-3.5 px-4 font-black text-brand-600">{t.SoCong} công</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.8 rounded-full bg-emerald-50 text-emerald-700 font-black border border-emerald-200 text-[11px]">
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
