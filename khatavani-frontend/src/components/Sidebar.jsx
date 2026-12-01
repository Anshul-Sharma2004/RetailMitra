import React from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Receipt,
  Package,
  BookOpen,
  Settings,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onOpenAi }) {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'pos', label: 'Billing Counter', icon: ShoppingCart },
    { id: 'invoices', label: 'Invoice History', icon: Receipt },
    { id: 'inventory', label: 'Inventory Stock', icon: Package },
    { id: 'udhaar', label: 'Udhaar Khata', icon: BookOpen },
    { id: 'settings', label: 'Store Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-screen sticky top-0 shrink-0 overflow-y-auto bg-[#F1F7F7] border-r border-[#DDD3D3] flex flex-col justify-between p-4">
      <div>
        {/* Brand Logo Header */}
        <div className="flex items-center gap-3 px-3 py-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7A535A] to-[#C88A93] flex items-center justify-center text-[#FFF8EF] shadow-md">
            <span className="font-extrabold text-lg">K</span>
          </div>
          <div>
            <h1 className="text-base font-extrabold text-[#3A2A2D] leading-tight">
              Khatavani<span className="text-[#7A535A]">.ai</span>
            </h1>
            <span className="text-xs text-[#5D6B6B] font-medium tracking-wide">Retail OS v1.0</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-[#7A535A] text-[#FFF8EF] shadow-xs'
                    : 'text-[#5D6B6B] hover:text-[#3A2A2D] hover:bg-[#D5E5E5]/60'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-[#FFF8EF]' : 'text-[#5D6B6B]'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* AI Copilot Action Badge */}
        <div className="mt-8 px-1">
          <button
            onClick={onOpenAi}
            className="w-full relative overflow-hidden group bg-gradient-to-br from-[#7A535A] to-[#3A2A2D] text-[#FFF8EF] p-3.5 rounded-2xl shadow-md hover:opacity-95 transition-all text-left"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#F2D2D4]">
                Store Copilot
              </span>
              <Sparkles size={16} className="text-[#F7CBCA] animate-pulse" />
            </div>
            <p className="text-xs font-bold text-[#FFF8EF]">Ask Khatavani AI</p>
            <p className="text-[11px] text-[#F2D2D4]/90 mt-0.5">"Aaj kitni sale hui?"</p>
          </button>
        </div>
      </div>

      {/* Plan Tier Badge */}
      <div className="p-3 bg-white border border-[#DDD3D3] rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-[#7A535A]" />
          <span className="text-xs font-bold text-[#3A2A2D]">Pro Tier Active</span>
        </div>
        <span className="text-[10px] bg-[#D5E5E5] border border-[#B0D7D8] text-[#3A2A2D] px-2 py-0.5 rounded-full font-extrabold">
          7D TRIAL
        </span>
      </div>
    </aside>
  );
}