import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Utensils,
  FolderTree,
  Scale,
  Layers,
  CheckSquare,
  Users,
  Truck,
  ShoppingBag,
  LogOut,
  ShieldCheck,
  Eye,
  Bell,
  UtensilsCrossed,
  UserCheck
} from 'lucide-react';

export default function AdminLayout({
  children,
  currentUser,
  onLogout,
  activeAdminTab,
  setActiveAdminTab
}) {
  const location = useLocation();

  const navTabs = [
    { id: 'revenue', label: 'Quản Lý Doanh Thu', icon: LayoutDashboard },
    { id: 'categories', label: 'Quản Lý Danh Mục Sản Phẩm', icon: FolderTree },
    { id: 'products', label: 'Quản Lý Sản Phẩm', icon: Utensils },
    { id: 'sizes', label: 'Quản Lý Kích Thước Món Ăn', icon: Scale },
    { id: 'option-groups', label: 'Quản Lý Nhóm Tuỳ Chọn Cho Sản Phẩm', icon: Layers },
    { id: 'options', label: 'Quản Lý Tuỳ Chọn', icon: CheckSquare },
    { id: 'staff', label: 'Quản Lý Nhân Viên', icon: Users },
    { id: 'delivery', label: 'Quản Lý Giao Hàng', icon: Truck },
    { id: 'orders', label: 'Quản Lý Đơn Đặt Hàng', icon: ShoppingBag },
  ];

  return (
    <div className="h-screen flex bg-slate-50/60 selection:bg-brand-500 selection:text-white overflow-hidden">
      
      {/* Sidebar - Cố định 100vh, luôn hiển thị các nút thao tác bên dưới, chỉ lướt chuột bên phải */}
      <aside className="w-68 sm:w-72 bg-white text-slate-700 flex flex-col justify-between shrink-0 border-r border-orange-100 shadow-sm z-30 h-screen">
        
        {/* Phần trên của Sidebar: Tiêu đề + Thẻ Admin + Menu các phân hệ quản trị */}
        <div className="flex flex-col flex-1 min-h-0">
          {/* Brand Header */}
          <div className="p-4 border-b border-orange-100 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 text-white flex items-center justify-center font-black shadow-md shadow-brand-500/20 shrink-0">
              <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                  F&B Store
                </span>
                <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-orange-50 text-brand-700 border border-orange-200">
                  ADMIN
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-bold block">
                Quản Trị Hệ Thống CS403C
              </span>
            </div>
          </div>

          {/* Current Admin User Identity Card */}
          <div className="p-2.5 mx-3 my-2 rounded-2xl bg-gradient-to-tr from-orange-50 via-amber-50/40 to-white border border-orange-200/80 flex items-center gap-2.5 shadow-2xs shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500 to-orange-500 text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-black text-slate-800 truncate">
                {currentUser?.name || 'Huỳnh Tấn Lộc (Admin)'}
              </div>
              <span className="inline-block text-[10px] text-brand-600 font-bold truncate">
                {currentUser?.email || 'admin@fnb.vn'}
              </span>
            </div>
          </div>

          {/* Navigation Tabs - Cuộn nhẹ nếu màn hình nhỏ, đầy đủ 9 chức năng quản trị */}
          <nav className="px-3 py-1 space-y-1 flex-1 overflow-y-auto min-h-0 pr-1.5">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider px-2.5 mb-1 flex items-center justify-between">
              <span>9 Chức Năng Quản Trị</span>
              <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
            </div>
            {navTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeAdminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveAdminTab(item.id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-500 via-orange-500 to-amber-500 text-white shadow-md shadow-brand-500/25 font-black'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-orange-50/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 stroke-[2.2] shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer actions - Ghim cố định ở chân sidebar, luôn nhìn thấy 100% */}
        <div className="p-3 border-t border-orange-100 space-y-1.5 bg-white shrink-0">
          <Link
            to="/staff"
            className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-xs font-bold text-amber-800 border border-amber-200/60 transition-colors shadow-2xs"
          >
            <UserCheck className="w-4 h-4 text-amber-600" />
            <span>Cổng Nhân Viên (Staff)</span>
          </Link>

          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-xs font-bold text-brand-700 border border-orange-200/60 transition-colors shadow-2xs"
          >
            <Eye className="w-4 h-4 text-brand-500" />
            <span>Xem Giao Diện Khách Hàng</span>
          </Link>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-600 border border-rose-200/60 transition-colors cursor-pointer shadow-2xs"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng Xuất Admin</span>
          </button>
        </div>

      </aside>

      {/* Main Content Area - Toàn bộ khu vực bên phải cuộn chuột mượt mà tự nhiên */}
      <div className="flex-1 h-screen overflow-y-auto min-w-0 flex flex-col">
        
        {/* Topbar Header - Cố định sticky đỉnh bên phải, cuộn chuột trên header vẫn cuộn được trang */}
        <header className="sticky top-0 z-20 h-16 sm:h-18 bg-white/95 backdrop-blur-md border-b border-orange-100 px-6 sm:px-8 flex items-center justify-between shrink-0 shadow-2xs">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{navTabs.find(t => t.id === activeAdminTab)?.label || 'Bảng Quản Trị'}</span>
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Hệ thống vận hành cơ sở dữ liệu MySQL 8.0 & 21 Bảng dữ liệu chuẩn 3NF
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-orange-50 text-brand-700 border border-orange-200 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              Quyền: Quản Trị Viên (Admin)
            </span>

            <div className="w-9 h-9 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center justify-center text-brand-600 hover:bg-orange-100 transition-colors cursor-pointer">
              <Bell className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Dynamic Admin Body - Cuộn chuột thoải mái dù ít hay nhiều dữ liệu */}
        <main className="flex-1 p-5 sm:p-7 min-h-[calc(100vh-4rem)] pb-24">
          {children}
        </main>
      </div>

    </div>
  );
}
