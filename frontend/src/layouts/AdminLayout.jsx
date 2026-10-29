import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Utensils,
  FolderTree,
  Users,
  CircleDollarSign,
  LogOut,
  ShieldCheck,
  Eye,
  ShoppingBag,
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
    { id: 'overview', label: 'Thống Kê Tổng Quan', icon: LayoutDashboard },
    { id: 'products', label: 'Quản Lý Món Ăn', icon: Utensils },
    { id: 'categories', label: 'Quản Lý Danh Mục', icon: FolderTree },
    { id: 'orders', label: 'Tất Cả Đơn Đặt Hàng', icon: ShoppingBag },
    { id: 'payroll', label: 'Nhân Sự & Bảng Lương', icon: CircleDollarSign },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50/60 selection:bg-brand-500 selection:text-white">
      
      {/* Sidebar - Theme Cam Trắng Đồng Bộ Khách Hàng */}
      <aside className="w-72 bg-white text-slate-700 flex flex-col shrink-0 border-r border-orange-100 shadow-sm z-30">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-orange-100 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 text-white flex items-center justify-center font-black shadow-md shadow-brand-500/20 shrink-0">
            <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                F&B Delights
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
        <div className="p-3.5 mx-4 my-4 rounded-2xl bg-gradient-to-tr from-orange-50 via-amber-50/40 to-white border border-orange-200/80 flex items-center gap-3 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-orange-500 text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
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

        {/* Navigation Tabs */}
        <nav className="px-4 space-y-1.5 flex-1">
          <div className="text-[11px] font-black text-slate-400 uppercase tracking-wider px-3 mb-2 flex items-center justify-between">
            <span>Phân Hệ Quản Trị</span>
            <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
          </div>
          {navTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeAdminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-500 via-orange-500 to-amber-500 text-white shadow-md shadow-brand-500/25 font-black scale-102'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-orange-50/70'
                }`}
              >
                <Icon className={`w-4 h-4 stroke-[2.3] ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-600'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-orange-100 space-y-2">
          <Link
            to="/staff"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-xs font-bold text-amber-800 border border-amber-200/60 transition-colors"
          >
            <UserCheck className="w-4 h-4 text-amber-600" />
            Cổng Nhân Viên (Staff)
          </Link>

          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-xs font-bold text-brand-700 border border-orange-200/60 transition-colors"
          >
            <Eye className="w-4 h-4 text-brand-500" />
            Xem Giao Diện Khách Hàng
          </Link>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-600 border border-rose-200/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất Admin
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Topbar Header */}
        <header className="h-20 bg-white/95 backdrop-blur-md border-b border-orange-100 px-8 flex items-center justify-between shrink-0 shadow-2xs">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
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

            <div className="w-10 h-10 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center justify-center text-brand-600 hover:bg-orange-100 transition-colors cursor-pointer">
              <Bell className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Dynamic Admin Body */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
