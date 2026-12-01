import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ShoppingCart,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Bot,
  QrCode,
  Receipt,
  PackageCheck,
  MailCheck,
  Zap,
  Store,
  Database,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Menu,
  X,
  Plus,
  Minus,
  Play,
  Mail,
  AlertTriangle
} from 'lucide-react';

// Scroll-Reveal Wrapper Component
function RevealOnScroll({ children, delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage({ onOpenAuth, onDemoLogin }) {
  const [previewTab, setPreviewTab] = useState('pos'); // 'pos' | 'udhaar' | 'inventory' | 'ai'
  const [dailyBills, setDailyBills] = useState(75);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // TAB 1: Interactive POS & QR State
  const [demoCart, setDemoCart] = useState([
    { id: 1, name: 'Aashirvaad Atta (10kg)', price: 435, qty: 1 },
    { id: 2, name: 'Fortune Mustard Oil (1L)', price: 160, qty: 2 },
  ]);

  // TAB 2: Interactive Udhaar Mail State
  const [sendingMail, setSendingMail] = useState(false);
  const [mailSent, setMailSent] = useState(false);

  // TAB 3: Interactive Live Stock Reorder State
  const [reorderedMap, setReorderedMap] = useState({});

  // TAB 4: Interactive AI Copilot State
  const [activePromptIdx, setActivePromptIdx] = useState(0);

  const aiConversations = [
    {
      q: 'Aaj ka total profit aur sabse zyada bikne wala item batao',
      a: 'Aaj kul ₹14,850 ki sale hui hai (19 bills) jisme estimated net profit ₹2,640 bana hai. Sabse zyada India Gate Basmati Rice (24 bags) bika hai!',
    },
    {
      q: 'Kaun sa samaan khatam hone wala hai?',
      a: 'Refined Sugar (4 KG) aur Fortune Mustard Oil (4L) minimum threshold se neeche hain. Reorder list mein add kar diya gaya hai.',
    },
    {
      q: 'Ramesh Kumar ka kitna udhaar pending hai?',
      a: 'Ramesh Kumar par ₹1,450 ka udhaar 5 din se due hai. Reminder email bhejne ke liye Udhaar Mail tab check karein.',
    },
  ];

  // POS Calculations & Handlers
  const demoTotal = demoCart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleAddSampleItem = () => {
    const sampleCatalog = [
      { id: 3, name: 'Tata Tea Premium (500g)', price: 235, qty: 1 },
      { id: 4, name: 'India Gate Basmati Rice (5kg)', price: 495, qty: 1 },
      { id: 5, name: 'Surf Excel Matic Liquid (1L)', price: 225, qty: 1 },
    ];
    const nextItem = sampleCatalog.find((s) => !demoCart.some((c) => c.id === s.id));
    if (nextItem) {
      setDemoCart([...demoCart, nextItem]);
    } else {
      setDemoCart(
        demoCart.map((item, idx) => (idx === 0 ? { ...item, qty: item.qty + 1 } : item))
      );
    }
  };

  const handleUpdateQty = (id, delta) => {
    setDemoCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleSendDemoReminder = () => {
    setSendingMail(true);
    setTimeout(() => {
      setSendingMail(false);
      setMailSent(true);
      setTimeout(() => setMailSent(false), 4500);
    }, 450);
  };

  // Interactive ROI calculation
  const hoursSavedMonthly = Math.round((dailyBills * 1.5 * 30) / 60);
  const fasterRecoveryAmount = dailyBills * 280;

  return (
    <div className="w-full min-h-screen bg-[#FFF8EF] text-[#3A2A2D] selection:bg-[#F2D2D4] selection:text-[#3A2A2D] overflow-x-hidden">
      {/* 1. FULL-WIDTH BOLD & HIGH-CONTRAST NAVBAR + MOBILE DRAWER */}
      <nav className="fixed top-0 left-0 right-0 z-40 w-full bg-[#F1F7F7]/95 backdrop-blur-md border-b-2 border-[#C88A93]/60 shadow-sm">
        <div className="w-full px-4 sm:px-8 lg:px-14 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#3A2A2D] via-[#7A535A] to-[#C88A93] flex items-center justify-center text-[#FFF8EF] font-black text-xl shadow-md shrink-0">
              K
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-[#3A2A2D]">
                Khatavani<span className="text-[#7A535A]">.ai</span>
              </span>
              <span className="hidden xs:inline-block text-[11px] font-black uppercase tracking-wider bg-[#3A2A2D] text-[#FFF8EF] px-2.5 py-0.5 rounded-full">
                Retail OS
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-extrabold text-[#3A2A2D]">
            <a href="#about-project" className="hover:text-[#7A535A] transition py-1">
              About OS
            </a>
            <a href="#features" className="hover:text-[#7A535A] transition py-1">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#7A535A] transition py-1">
              Workflow
            </a>
            <a href="#roi" className="hover:text-[#7A535A] transition py-1">
              ROI Calculator
            </a>
            <a href="#pricing" className="hover:text-[#7A535A] transition py-1">
              Pricing Plans
            </a>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAuth}
              className="text-sm font-extrabold text-[#3A2A2D] bg-white hover:bg-[#FFF8EF] border-2 border-[#DDD3D3] px-4 py-2.5 rounded-xl transition"
            >
              Sign In
            </button>
            <button
              onClick={onDemoLogin}
              className="flex items-center gap-2 text-sm font-black bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] px-5 py-2.5 rounded-xl transition shadow-md"
            >
              <Play size={14} className="fill-current" /> Instant Demo Login
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="sm:hidden p-2.5 rounded-xl bg-white border-2 border-[#DDD3D3] text-[#3A2A2D]"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#FFF8EF] border-b-2 border-[#DDD3D3] px-5 py-4 space-y-3 text-sm font-extrabold shadow-lg">
            <div className="flex flex-col space-y-2.5 text-[#3A2A2D]">
              <a href="#about-project" onClick={() => setMobileMenuOpen(false)}>
                About OS
              </a>
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                Workflow
              </a>
              <a href="#roi" onClick={() => setMobileMenuOpen(false)}>
                ROI Calculator
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pricing Plans
              </a>
            </div>
            <div className="pt-2 border-t border-[#DDD3D3] grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 rounded-xl border-2 border-[#DDD3D3] bg-white text-[#3A2A2D] font-extrabold"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDemoLogin();
                }}
                className="w-full py-2.5 rounded-xl bg-[#7A535A] text-[#FFF8EF] font-black"
              >
                Instant Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* 2. FULL-WIDTH HERO SECTION + SPLIT WORKSPACE SHOWCASE */}
      <section className="w-full pt-28 sm:pt-32 pb-16 px-4 sm:px-8 lg:px-14 relative">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#F2D2D4]/45 blur-3xl pointer-events-none" />
        <div className="absolute top-36 -right-20 w-96 h-96 rounded-full bg-[#D5E5E5]/60 blur-3xl pointer-events-none" />

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          {/* LEFT HERO COPY (6 Cols on Desktop) */}
          <div className="lg:col-span-6 text-left space-y-5">
            <div className="inline-flex items-center gap-2 bg-[#F1F7F7] border border-[#B0D7D8] px-3.5 py-1.5 rounded-full text-[#3A2A2D] text-[11px] sm:text-xs font-extrabold shadow-2xs">
              <Sparkles size={14} className="text-[#7A535A] shrink-0" />
              <span>Smart Retail &amp; Udhaar OS for Indian Kirana Stores</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight text-[#3A2A2D] leading-[1.12]">
              Apni Dukaan Ko Banayein{' '}
              <span className="bg-gradient-to-r from-[#7A535A] via-[#C88A93] to-[#3A2A2D] bg-clip-text text-transparent">
                Smart, Fast &amp; 100% Digital
              </span>
            </h1>

            {/* SIGNATURE DARK BOLD ITALIC SLOGAN */}
            <blockquote className="font-serif italic font-black text-sm sm:text-lg text-[#3A2A2D] bg-[#F2D2D4]/45 border-l-4 border-[#7A535A] px-4 py-3 rounded-r-xl shadow-2xs">
              “Purane Bahi-Khate Se Azaadi — Har Bill, Har Stock Aur Har Udhaar Ab AI Ki Nigrani Mein.”
            </blockquote>

            <p className="text-xs sm:text-sm md:text-base text-[#5D6B6B] font-medium leading-relaxed">
              Ultra-fast POS counter billing, 80mm thermal slips with live UPI QR, automated Udhaar Khata email reminders, aur Hinglish AI Copilot jo dukaan ka har hisaab secondon mein bataye.
            </p>

            {/* 1-CLICK DEMO SHOPKEEPER LOGIN + REGISTER CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onDemoLogin}
                className="flex items-center justify-center gap-2 bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] font-extrabold px-6 py-4 rounded-2xl text-xs sm:text-sm shadow-md transition group"
              >
                <Store size={17} />
                Login as Demo Shopkeeper (No Signup)
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onOpenAuth}
                className="bg-white border border-[#DDD3D3] text-[#3A2A2D] hover:bg-[#F1F7F7] font-extrabold px-6 py-4 rounded-2xl text-xs sm:text-sm transition text-center"
              >
                Register Shop — Free Trial
              </button>
            </div>

            {/* 4 Shopkeeper-Friendly Impact Metrics */}
            <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { value: '10x Faster', label: 'Counter Billing' },
                { value: '3x Recovery', label: 'Udhaar Nudges' },
                { value: 'Zero Stock-Out', label: 'Real-Time Alerts' },
                { value: '24/7 AI', label: 'Hinglish Copilot' }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white/95 border border-[#DDD3D3] rounded-xl p-3 text-left shadow-2xs"
                >
                  <div className="text-sm sm:text-base font-black text-[#7A535A]">{stat.value}</div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#5D6B6B]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT INTERACTIVE WORKSPACE PREVIEW (6 Cols on Desktop) */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-white rounded-3xl p-3 sm:p-4 border border-[#DDD3D3] shadow-xl">
              <div className="bg-[#F1F7F7]/85 rounded-2xl p-4 sm:p-5 border border-[#DDD3D3] space-y-4">
                {/* Browser Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDD3D3]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C88A93]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#B0D7D8]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#7A535A]" />
                    <span className="text-[11px] font-mono font-bold text-[#5D6B6B] ml-1.5">
                      demo.khatavani.ai
                    </span>
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-800 bg-[#D5E5E5] border border-[#B0D7D8] px-2.5 py-0.5 rounded-full">
                    ● Live Interactive Preview
                  </span>
                </div>

                {/* 4 Interactive Tabs */}
                <div className="bg-white border border-[#DDD3D3] rounded-xl p-1 grid grid-cols-2 sm:grid-cols-4 gap-1 text-[11px] font-extrabold">
                  {[
                    { id: 'pos', label: 'POS & QR' },
                    { id: 'udhaar', label: 'Udhaar Mail' },
                    { id: 'inventory', label: 'Live Stock' },
                    { id: 'ai', label: 'AI Copilot' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setPreviewTab(tab.id)}
                      className={`py-2 px-2 rounded-lg transition text-center ${
                        previewTab === tab.id
                          ? 'bg-[#7A535A] text-[#FFF8EF]'
                          : 'text-[#5D6B6B] hover:text-[#3A2A2D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: LIVE INTERACTIVE POS & DYNAMIC UPI QR */}
                {previewTab === 'pos' && (
                  <div className="space-y-3 text-left">
                    <div className="bg-white p-4 rounded-2xl border border-[#DDD3D3] space-y-2.5">
                      <div className="flex flex-wrap justify-between items-center gap-2 pb-2 border-b border-[#F1F7F7]">
                        <div>
                          <span className="text-xs font-extrabold text-[#3A2A2D] block">
                            Sharma General Store (Sample)
                          </span>
                          <span className="text-[10px] text-[#5D6B6B]">
                            Click + Add Item to test live bill &amp; UPI QR sync
                          </span>
                        </div>
                        <button
                          onClick={handleAddSampleItem}
                          className="flex items-center gap-1 bg-[#7A535A] hover:bg-[#3A2A2D] active:scale-95 text-[#FFF8EF] text-[11px] font-extrabold px-3 py-1.5 rounded-xl transition shadow-2xs"
                        >
                          <Plus size={13} /> Add Item
                        </button>
                      </div>

                      <div className="space-y-2 text-xs max-h-40 overflow-y-auto pr-0.5">
                        {demoCart.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center p-2.5 bg-[#FFF8EF] border border-[#DDD3D3]/60 rounded-xl"
                          >
                            <div>
                              <span className="font-extrabold text-[#3A2A2D]">{item.name}</span>
                              <span className="block text-[10px] text-[#5D6B6B]">
                                ₹{item.price} &times; {item.qty}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1 bg-white border border-[#DDD3D3] rounded-lg px-1.5 py-0.5">
                                <button
                                  onClick={() => handleUpdateQty(item.id, -1)}
                                  className="text-[#7A535A] hover:text-[#3A2A2D] p-0.5"
                                >
                                  <Minus size={11} />
                                </button>
                                <span className="font-extrabold text-[11px] w-4 text-center">
                                  {item.qty}
                                </span>
                                <button
                                  onClick={() => handleUpdateQty(item.id, 1)}
                                  className="text-[#7A535A] hover:text-[#3A2A2D] p-0.5"
                                >
                                  <Plus size={11} />
                                </button>
                              </div>
                              <span className="font-black text-[#3A2A2D] w-16 text-right">
                                ₹{(item.price * item.qty).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-between items-center text-xs">
                        <span className="text-[#5D6B6B] font-bold">80mm Slip + Auto UPI QR</span>
                        <span className="text-base sm:text-lg font-black text-[#7A535A]">
                          ₹{demoTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* High-Contrast Pure White Text on Dark Brown UPI Strip */}
                    <div className="bg-gradient-to-r from-[#7A535A] to-[#3A2A2D] text-white p-4 rounded-2xl flex items-center justify-between gap-3 shadow-xs">
                      <div className="space-y-1">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-white/85">
                          Dynamic Merchant UPI QR (Live Amount)
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-white break-all">
                          upi://pay?pa=sharmastore.demo@upi&amp;am={demoTotal}
                        </p>
                        <p className="text-[11px] font-medium text-white/95 leading-snug">
                          Bill total badalte hi QR code mein exact ₹{demoTotal} auto-lock ho jata hai.
                        </p>
                      </div>
                      <div className="p-2 rounded-xl bg-white/15 border border-white/20 shrink-0 flex flex-col items-center">
                        <QrCode size={26} className="text-white" />
                        <span className="text-[8px] font-black mt-0.5">₹{demoTotal}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: INTERACTIVE UDHAAR KHATA + SEND REMINDER TOAST */}
                {previewTab === 'udhaar' && (
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#DDD3D3] space-y-3.5 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase bg-[#F7CBCA]/70 text-[#7A535A] px-2.5 py-1 rounded-full">
                        Automated Recovery Engine
                      </span>
                      <span className="text-[11px] font-bold text-[#5D6B6B]">Overdue: 5 Days</span>
                    </div>

                    <h4 className="text-sm sm:text-base font-black text-[#3A2A2D]">
                      1-Click Payment Reminder &amp; Auto-Cron Alerts
                    </h4>

                    {/* Live Toast Notification on Send Reminder Click */}
                    {mailSent && (
                      <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-3.5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2">
                        <MailCheck size={16} className="text-emerald-600 shrink-0" />
                        <span>Email Sent! Ramesh Kumar ko ₹1,450 ka payment reminder bhej diya gaya.</span>
                      </div>
                    )}

                    <div className="bg-[#FFF8EF] border border-[#C88A93] rounded-xl p-3.5 space-y-3 text-xs">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="font-extrabold text-sm text-[#3A2A2D] block">
                            Ramesh Kumar
                          </span>
                          <span className="text-[11px] text-[#5D6B6B] break-all">
                            ramesh.kumar.demo@example.com • Limit Used: 29%
                          </span>
                        </div>
                        <span className="font-black text-sm text-[#7A535A] shrink-0">
                          ₹1,450.00
                        </span>
                      </div>

                      <button
                        onClick={handleSendDemoReminder}
                        disabled={sendingMail}
                        className="w-full flex items-center justify-center gap-2 bg-[#7A535A] hover:bg-[#3A2A2D] active:scale-[0.99] text-[#FFF8EF] font-extrabold py-2.5 rounded-xl text-xs transition shadow-2xs"
                      >
                        <Mail size={14} />
                        {sendingMail
                          ? 'Sending Reminder Email...'
                          : mailSent
                          ? 'Email Sent ✓'
                          : 'Send Reminder'}
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB 3: INTERACTIVE LIVE STOCK + 1-CLICK REORDER */}
                {previewTab === 'inventory' && (
                  <div className="space-y-3 text-xs text-left">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-[#3A2A2D] flex items-center gap-1.5">
                        <AlertTriangle size={14} className="text-[#7A535A]" /> Low-Stock Threshold Monitor
                      </span>
                      <span className="text-[10px] font-extrabold bg-[#F7CBCA] text-[#7A535A] px-2.5 py-0.5 rounded-full">
                        Auto-Reorder Active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        {
                          id: 'salt',
                          name: 'Tata Salt Iodized (1kg)',
                          stock: '42 PACKETS',
                          margin: '+22% Margin',
                          status: 'HEALTHY',
                          low: false
                        },
                        {
                          id: 'sugar',
                          name: 'Refined Sugar (Loose)',
                          stock: '4 KG (Min: 10)',
                          margin: '+14% Margin',
                          status: 'LOW STOCK',
                          low: true
                        }
                      ].map((item) => {
                        const isReordered = reorderedMap[item.id];
                        return (
                          <div
                            key={item.id}
                            className="p-4 rounded-xl bg-white border border-[#DDD3D3] space-y-2 flex flex-col justify-between"
                          >
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <span
                                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                    item.low
                                      ? 'bg-[#F7CBCA] text-[#7A535A]'
                                      : 'bg-[#D5E5E5] text-[#3A2A2D]'
                                  }`}
                                >
                                  {item.status}
                                </span>
                                <span className="text-[10px] font-bold text-emerald-700">
                                  {item.margin}
                                </span>
                              </div>
                              <div className="font-extrabold text-sm text-[#3A2A2D]">{item.name}</div>
                              <div className="font-black text-[#7A535A]">{item.stock}</div>
                            </div>

                            {item.low && (
                              <button
                                onClick={() =>
                                  setReorderedMap((prev) => ({
                                    ...prev,
                                    [item.id]: !prev[item.id],
                                  }))
                                }
                                className={`mt-2 w-full py-1.5 rounded-lg text-[11px] font-extrabold transition ${
                                  isReordered
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF]'
                                }`}
                              >
                                {isReordered ? 'Added to Reorder ✓' : '+ Add to Reorder'}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB 4: INTERACTIVE HINGLISH AI STORE COPILOT */}
                {previewTab === 'ai' && (
                  <div className="bg-gradient-to-br from-[#3A2A2D] to-[#7A535A] text-white p-4 sm:p-5 rounded-2xl space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/90">
                        Natural Hinglish AI Assistant
                      </span>
                      <Bot size={18} className="text-white" />
                    </div>

                    {/* Interactive Prompt Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {['Profit & Top Item', 'Low Stock Check', 'Ramesh Udhaar'].map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePromptIdx(idx)}
                          className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full transition ${
                            activePromptIdx === idx
                              ? 'bg-white text-[#3A2A2D]'
                              : 'bg-white/15 text-white hover:bg-white/25'
                          }`}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <div className="bg-white/10 p-3.5 rounded-xl text-xs space-y-2 border border-white/20">
                      <p className="text-[#F7CBCA] font-bold">
                        “{aiConversations[activePromptIdx].q}”
                      </p>
                      <p className="text-white font-medium leading-relaxed">
                        {aiConversations[activePromptIdx].a}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH ABOUT THE PROJECT & ARCHITECTURE HIGHLIGHTS */}
      <section
        id="about-project"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 bg-white border-y border-[#DDD3D3]"
      >
        <div className="w-full space-y-10">
          <RevealOnScroll className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#7A535A]">
              About Khatavani.ai Retail OS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#3A2A2D]">
              Traditional Bahi-Khata Aur Modern AI Ka Sangam
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B6B] leading-relaxed">
              Bharat ki 90% kirana aur retail dukanein aaj bhi register aur calculator par chalti hain, jisse udhaar vasooli mein deri aur stock out-of-stock hone ka nuksaan hota hai.{' '}
              <strong className="text-[#3A2A2D]">Khatavani.ai</strong> is problem ko solve karne ke liye banaya gaya ek complete multi-tenant SaaS platform hai.
            </p>
          </RevealOnScroll>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: '100% Shop Data Privacy',
                desc: 'Har registered shopkeeper ka stock aur grahak khata alag aur encrypted rehta hai.'
              },
              {
                icon: Database,
                title: 'Real-Time Stock Engine',
                desc: 'Har bill bante hi inventory quantity, profit margin aur reorder threshold turant update hote hain.'
              },
              {
                icon: Cpu,
                title: 'Smart Hinglish Copilot',
                desc: 'Sirf chatbot nahi—AI aapke store ke real numbers padh kar Hinglish mein actionable salah deta hai.'
              },
              {
                icon: TrendingUp,
                title: 'Executive Store Analytics',
                desc: 'Day-wise sales vs stock outflow charts, credit limit health aur top-selling SKUs ek hi screen par.'
              }
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <RevealOnScroll key={i} delay={i * 90}>
                  <div className="h-full bg-[#F1F7F7]/75 border border-[#DDD3D3] rounded-2xl p-6 space-y-3 hover:border-[#C88A93] hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#DDD3D3] flex items-center justify-center text-[#7A535A]">
                      <Icon size={19} />
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#3A2A2D]">{card.title}</h3>
                    <p className="text-xs text-[#5D6B6B] leading-relaxed">{card.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH ALL 6 ENTERPRISE FEATURES GRID */}
      <section id="features" className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 bg-[#FFF8EF]">
        <div className="w-full space-y-10">
          <RevealOnScroll className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#7A535A]">
              Complete Feature Suite
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#3A2A2D]">
              Ek Hi Platform, Har Zaroorat Poori
            </h2>
            <p className="text-xs sm:text-sm text-[#5D6B6B]">
              Counter billing se lekar supplier reorder aur thermal QR printing tak sab kuch built-in.
            </p>
          </RevealOnScroll>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShoppingCart,
                title: 'High-Speed POS Billing',
                desc: '1-click quick-pick product cards, barcode search, chutta return calculator, aur Cash/UPI/Udhaar billing.'
              },
              {
                icon: QrCode,
                title: 'Store Branding & Live UPI QR',
                desc: 'Apni dukaan ka address, GSTIN aur UPI ID save karein—har thermal receipt par scannable payment QR print hoga.'
              },
              {
                icon: BookOpen,
                title: 'Udhaar Khata & Auto Mail',
                desc: 'Credit limit tracking, partial jama entry, aur due date nikalte hi automated email payment reminders.'
              },
              {
                icon: Bot,
                title: 'Hinglish AI Store Copilot',
                desc: 'Database-verified AI assistant jo aapke sawaalon par live stock, daily revenue aur due reports batata hai.'
              },
              {
                icon: Receipt,
                title: 'Invoice History & Reprint',
                desc: 'Har purane bill ko invoice number ya grahak ke naam se search karein aur duplicate receipt print karein.'
              },
              {
                icon: PackageCheck,
                title: 'Live Stock & Refill Audit Log',
                desc: 'Low-stock alerts, profit margin badges, aur har refill ki date-time history ek hi ledger mein.'
              }
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <RevealOnScroll key={idx} delay={idx * 80}>
                  <div className="h-full p-6 rounded-2xl bg-white border border-[#DDD3D3] space-y-3 hover:border-[#C88A93] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-[#F2D2D4]/80 border border-[#C88A93]/40 flex items-center justify-center text-[#7A535A]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-extrabold text-[#3A2A2D]">{feat.title}</h3>
                    <p className="text-xs text-[#5D6B6B] leading-relaxed">{feat.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH HOW IT WORKS (3-STEP WORKFLOW) */}
      <section
        id="how-it-works"
        className="w-full py-16 px-4 sm:px-8 lg:px-14 bg-[#F1F7F7] border-y border-[#DDD3D3]"
      >
        <div className="w-full space-y-10">
          <RevealOnScroll className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#7A535A]">
              2-Minute Digital Onboarding
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#3A2A2D]">
              Kaise Kaam Karta Hai Khatavani.ai?
            </h2>
          </RevealOnScroll>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Store & UPI QR Setup Karein',
                desc: 'Shop name, GSTIN, address aur apna UPI ID save karein—har thermal receipt par aapka payment QR auto-print hoga.'
              },
              {
                step: '02',
                title: 'Billing Karein, Stock Khud Update Hoga',
                desc: 'Counter par bill banate hi database se stock minus hota hai aur low-stock items reorder list mein jud jaate hain.'
              },
              {
                step: '03',
                title: 'Auto-Reminders & AI Se Vasooli Badhayein',
                desc: 'Udhaar due date par grahak ko email reminder jaata hai aur AI Copilot aapko har din ka munafa batata hai.'
              }
            ].map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 110}>
                <div className="h-full bg-white p-6 rounded-2xl border border-[#DDD3D3] shadow-2xs space-y-3 hover:-translate-y-1 transition-all duration-300">
                  <span className="inline-block text-xs font-black bg-[#F2D2D4] text-[#7A535A] px-3 py-1 rounded-lg">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-extrabold text-[#3A2A2D]">{item.title}</h3>
                  <p className="text-xs text-[#5D6B6B] leading-relaxed">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH INTERACTIVE SHOPKEEPER SAVINGS CALCULATOR */}
      <section id="roi" className="w-full py-16 px-4 sm:px-8 lg:px-14 bg-[#FFF8EF]">
        <RevealOnScroll className="w-full">
          <div className="w-full bg-gradient-to-br from-[#3A2A2D] to-[#7A535A] text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-white px-3 py-1 rounded-full">
                <Zap size={12} /> Interactive Store ROI Calculator
              </span>
              <h3 className="text-xl sm:text-3xl font-black leading-tight text-white">
                Dekhein Aapki Dukaan Ka Kitna Samay Aur Paisa Bachega
              </h3>
              <p className="text-xs text-white/90">
                Neeche slider se apni dukaan ke rozana ke bills select karein:
              </p>

              <div className="pt-2 space-y-2">
                <div className="flex justify-between text-xs font-extrabold text-white">
                  <span>Daily Customer Bills:</span>
                  <span className="text-[#F7CBCA] text-sm">{dailyBills} Bills / Day</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="300"
                  step="5"
                  value={dailyBills}
                  onChange={(e) => setDailyBills(Number(e.target.value))}
                  className="w-full accent-[#F7CBCA] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-white/10 border border-white/20 rounded-2xl p-5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-white/85">Monthly Time Saved</span>
                <div className="text-2xl sm:text-3xl font-black text-white">{hoursSavedMonthly} Hrs</div>
                <span className="text-[10px] text-white/90">No manual register totaling</span>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-2xl p-5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-white/85">Faster Udhaar Recovery</span>
                <div className="text-2xl sm:text-3xl font-black text-[#F7CBCA]">
                  ₹{fasterRecoveryAmount.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] text-white/90">Via automated email nudges</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 7. FULL-WIDTH PRICING PLANS SECTION */}
      <section
        id="pricing"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 bg-[#F1F7F7]/60 border-t border-[#DDD3D3]"
      >
        <div className="w-full space-y-10">
          <RevealOnScroll className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#7A535A]">
              Simple Transparent Pricing
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#3A2A2D]">Vyapaar Ke Anusaar Plans</h2>
            <p className="text-xs sm:text-sm text-[#5D6B6B]">
              Shuruat karein 7-day fully unlocked free trial ke saath.
            </p>
          </RevealOnScroll>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free Trial */}
            <RevealOnScroll delay={0}>
              <div className="h-full bg-white p-7 rounded-3xl border border-[#DDD3D3] shadow-xs space-y-5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5D6B6B]">
                    Trial Tier
                  </span>
                  <h3 className="text-xl font-black text-[#3A2A2D] mt-1">7 Days Free Trial</h3>
                  <div className="mt-3 text-3xl font-black text-[#3A2A2D]">
                    ₹0 <span className="text-xs text-[#5D6B6B] font-semibold">/ 7 din</span>
                  </div>
                  <p className="text-xs text-[#5D6B6B] mt-2">
                    Dukaan setup karein aur saare features bina kisi rukawat ke test karein.
                  </p>
                  <div className="mt-5 space-y-2.5 text-xs text-[#3A2A2D] font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Full POS Billing Terminal
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Live Inventory &amp; Refill Log
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Udhaar Khata Reminders
                    </div>
                  </div>
                </div>
                <button
                  onClick={onOpenAuth}
                  className="w-full bg-[#3A2A2D] hover:bg-[#7A535A] text-[#FFF8EF] font-extrabold py-3.5 rounded-xl text-xs transition"
                >
                  Start Free Trial
                </button>
              </div>
            </RevealOnScroll>

            {/* Smart Dukan (Popular) */}
            <RevealOnScroll delay={110}>
              <div className="h-full bg-white p-7 rounded-3xl border-2 border-[#7A535A] shadow-xl space-y-5 relative flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                <span className="absolute -top-3 right-6 bg-[#7A535A] text-[#FFF8EF] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A535A]">
                    Smart Dukan
                  </span>
                  <h3 className="text-xl font-black text-[#3A2A2D] mt-1">Vyapar Growth</h3>
                  <div className="mt-3 text-3xl font-black text-[#3A2A2D]">
                    ₹499 <span className="text-xs text-[#5D6B6B] font-semibold">/ month</span>
                  </div>
                  <p className="text-xs text-[#5D6B6B] mt-2">
                    Active retail counters aur daily high-volume Udhaar recovery ke liye.
                  </p>
                  <div className="mt-5 space-y-2.5 text-xs text-[#3A2A2D] font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Unlimited SKUs &amp; Invoices
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Automated Daily Due Emails
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Custom UPI QR &amp; 80mm Print
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Sales &amp; Profit Analytics
                    </div>
                  </div>
                </div>
                <button
                  onClick={onOpenAuth}
                  className="w-full bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] font-extrabold py-3.5 rounded-xl text-xs shadow-sm transition"
                >
                  Get Started Now
                </button>
              </div>
            </RevealOnScroll>

            {/* Khatavani Copilot */}
            <RevealOnScroll delay={220}>
              <div className="h-full bg-white p-7 rounded-3xl border border-[#DDD3D3] shadow-xs space-y-5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5D6B6B]">
                    Enterprise AI
                  </span>
                  <h3 className="text-xl font-black text-[#3A2A2D] mt-1">Khatavani Copilot</h3>
                  <div className="mt-3 text-3xl font-black text-[#3A2A2D]">
                    ₹999 <span className="text-xs text-[#5D6B6B] font-semibold">/ month</span>
                  </div>
                  <p className="text-xs text-[#5D6B6B] mt-2">
                    Proactive restock intelligence, AI insights aur complete store automation ke saath.
                  </p>
                  <div className="mt-5 space-y-2.5 text-xs text-[#3A2A2D] font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> All Smart Dukan Features
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> 24/7 Hinglish AI Store Copilot
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Auto Low-Stock Reorder Engine
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-700 shrink-0" /> Priority Multi-Counter Support
                    </div>
                  </div>
                </div>
                <button
                  onClick={onOpenAuth}
                  className="w-full bg-[#3A2A2D] hover:bg-[#7A535A] text-[#FFF8EF] font-extrabold py-3.5 rounded-xl text-xs transition"
                >
                  Upgrade to Copilot
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 8. FULL-WIDTH FOOTER */}
      <footer className="w-full bg-[#3A2A2D] text-white py-10 px-4 sm:px-8 lg:px-14 text-center text-xs">
        <div className="w-full space-y-2">
          <div className="flex items-center justify-center gap-2 text-base font-black text-white">
            <Store size={18} className="text-[#F7CBCA]" />
            <span>Khatavani.ai</span>
          </div>
          <p className="font-serif italic text-[#F7CBCA]">
            “Har Dukaan Ka Digital Bahi-Khata, Jo Khud Bole Aur Khud Hisaab Rakhe.”
          </p>
          <p className="text-white/85 pt-1">
            Built for modern Indian retail &amp; Kirana ecosystem.
          </p>
          <p className="text-[11px] text-white/60 pt-2">
            &copy; 2026 Khatavani.ai Retail OS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}