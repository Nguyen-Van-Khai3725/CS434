import React from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  Truck,
  CalendarDays,
  LogOut,
  Eye,
  Coffee,
  CheckCircle2,
  Clock
} from 'lucide-react';

export default function StaffLayout({
  children,
  currentUser,
  onLogout,
  activeStaffTab,
  setActiveStaffTab
}) {
  const staffTabs = [
    { id: 'orders', label: 'Duyệt & Quản Lý Đơn Hàng', icon: ClipboardCheck },
    { id: 'delivery', label: 'Điều Phối Giao Hàng', icon: Truck },
    { id: 'attendance', label: 'Chấm Công & Điểm Danh Ca', icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100/80">
      
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 shadow-xl">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-blue-400 text-white flex items-center justify-center font-black shadow-lg shadow-indigo-500/20">
            <Coffee className="w-5 h-5 stroke-[2.3]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-white font-black text-base tracking-tight">Staff Portal</h1>
              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                STAFF
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Bàn Giao & Vận Hành Ca</span>
          </div>
        </div>

        {/* Current Staff Card */}
        <div className="p-4 mx-4 my-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
            NV
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white truncate">
              {currentUser?.name || 'Trần Tiến Đạt'}
            </div>
            <span className="inline-block text-[10px] text-indigo-400 font-semibold truncate">
              {currentUser?.email || 'staff@fnb.vn'} (Pha chế)
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="px-4 space-y-1.5 flex-1">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">
            Nghiệp Vụ Cửa Hàng
          </div>
          {staffTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeStaffTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveStaffTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2.2]" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-xs font-bold text-slate-300 hover:text-white transition-colors"
          >
            <Eye className="w-4 h-4 text-amber-400" />
            Xem Giao Diện Khách Hàng
          </Link>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-xs font-bold text-rose-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất Nhân Viên
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Topbar */}
        <header className="h-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-8 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {staffTabs.find(t => t.id === activeStaffTab)?.label || 'Cổng Nhân Viên'}
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Quy trình phê duyệt đơn đặt món & điểm danh ca làm theo Báo cáo Mục 2.3.9 & 2.3.12
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Quyền: Nhân Viên Cửa Hàng
            </span>
          </div>
        </header>

        {/* Dynamic Staff Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
