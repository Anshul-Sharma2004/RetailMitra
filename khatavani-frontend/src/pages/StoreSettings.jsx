import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import {
  Store,
  QrCode,
  Printer,
  CheckCircle2,
  AlertCircle,
  Save,
  MapPin,
  FileBadge2,
  Phone,
  Sparkles,
  RefreshCw
} from 'lucide-react';

export default function StoreSettings() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ text: '', isError: false });

  const [form, setForm] = useState({
    shopName: user?.shopName || '',
    email: user?.email || '',
    phone: '',
    shopAddress: '',
    gstin: '',
    upiId: '',
    invoiceFooter: 'Dhanyawaad! Dobara padharein.',
    receiptFormat: '80MM'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const res = await api.getStoreSettings();
        if (res.data) {
          setForm((prev) => ({
            ...prev,
            ...res.data
          }));
          localStorage.setItem('khatavani_store_settings', JSON.stringify(res.data));
        }
      } catch (err) {
        console.error('Failed to load store settings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ text: '', isError: false });

    try {
      const res = await api.updateStoreSettings(form);
      if (res.data) {
        setForm((prev) => ({ ...prev, ...res.data }));
        localStorage.setItem('khatavani_store_settings', JSON.stringify(res.data));
      }
      setStatusMsg({
        text: 'Dukaan ki branding, UPI QR aur thermal receipt settings save ho gayi!',
        isError: false
      });
    } catch (err) {
      setStatusMsg({
        text: err.response?.data?.message || 'Settings save karne mein error aaya.',
        isError: true
      });
    } finally {
      setSaving(false);
    }
  };

  // Dynamic UPI QR URL generator for Live Receipt Preview
  const upiUri = form.upiId
    ? `upi://pay?pa=${encodeURIComponent(form.upiId)}&pn=${encodeURIComponent(
        form.shopName || 'Khatavani Store'
      )}&cu=INR`
    : '';

  const qrImageUrl = upiUri
    ? `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiUri)}`
    : '';

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-[#FFF8EF] min-h-screen text-[#3A2A2D]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#3A2A2D]">
            Store Settings & UPI QR Branding
          </h2>
          <p className="text-xs text-[#5D6B6B] mt-0.5">
            Customize shop header, GSTIN, UPI payment QR code, and thermal bill format
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-[#D5E5E5] text-[#3A2A2D] border border-[#B0D7D8] px-3 py-1.5 rounded-full">
          <Sparkles size={13} className="text-[#7A535A]" /> Auto-Synced with Invoices & Reminders
        </span>
      </div>

      {/* Status Alert */}
      {statusMsg.text && (
        <div
          className={`p-3.5 rounded-2xl text-xs flex items-center justify-between gap-2 border ${
            statusMsg.isError
              ? 'bg-[#F7CBCA]/60 border-[#C88A93] text-[#3A2A2D]'
              : 'bg-[#D5E5E5]/80 border-[#B0D7D8] text-[#3A2A2D]'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold">
            {statusMsg.isError ? (
              <AlertCircle size={16} className="text-[#7A535A]" />
            ) : (
              <CheckCircle2 size={16} className="text-emerald-700" />
            )}
            <span>{statusMsg.text}</span>
          </div>
          <button
            onClick={() => setStatusMsg({ text: '', isError: false })}
            className="text-[11px] font-bold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-[#DDD3D3] rounded-2xl p-8 flex items-center justify-center gap-2 text-xs font-bold text-[#5D6B6B]">
          <RefreshCw size={16} className="animate-spin text-[#7A535A]" />
          Loading store configuration...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT (7 Cols): Store & UPI Settings Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-7 bg-white border border-[#DDD3D3] rounded-2xl p-6 shadow-xs space-y-5 text-xs"
          >
            <div className="flex items-center gap-2.5 border-b border-[#F1F7F7] pb-3.5">
              <div className="p-2 rounded-xl bg-[#F2D2D4]/70 text-[#7A535A]">
                <Store size={18} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#3A2A2D]">Shop Identity & Tax Details</h3>
                <p className="text-[11px] text-[#5D6B6B]">
                  Yeh details aapke har printed bill ke top header par dikhengi
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-[#5D6B6B] mb-1">Shop / Store Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anshul Kiryana Store"
                  value={form.shopName}
                  onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                  className="w-full bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl px-3.5 py-2.5 font-bold text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#5D6B6B] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Phone size={12} /> Store Contact Phone *
                  </span>
                </label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl px-3.5 py-2.5 font-semibold text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#5D6B6B] mb-1">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} /> Complete Shop Address
                </span>
              </label>
              <input
                type="text"
                placeholder="e.g. Main Bazaar, Near Bus Stand, Hisar, Haryana"
                value={form.shopAddress}
                onChange={(e) => setForm({ ...form, shopAddress: e.target.value })}
                className="w-full bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl px-3.5 py-2.5 text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-[#5D6B6B] mb-1">
                  <span className="inline-flex items-center gap-1">
                    <FileBadge2 size={12} /> GSTIN (Optional)
                  </span>
                </label>
                <input
                  type="text"
                  maxLength={15}
                  placeholder="e.g. 06AABCU9603R1ZM"
                  value={form.gstin}
                  onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })}
                  className="w-full bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl px-3.5 py-2.5 font-mono uppercase text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#5D6B6B] mb-1">
                  <span className="inline-flex items-center gap-1 text-[#7A535A]">
                    <QrCode size={12} /> Merchant UPI ID (For Bill QR)
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. anshulstore@okicici / 9876543210@ybl"
                  value={form.upiId}
                  onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                  className="w-full bg-[#FFF8EF] border border-[#C88A93] rounded-xl px-3.5 py-2.5 font-mono font-bold text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
                />
              </div>
            </div>

            {/* Paper Size Selector */}
            <div>
              <label className="block font-bold text-[#5D6B6B] mb-2">
                <span className="inline-flex items-center gap-1">
                  <Printer size={12} /> Default Receipt Print Setup
                </span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: '80MM',
                    title: '80mm Thermal POS Slip',
                    desc: 'Compact roll printer receipt (Standard Kirana)'
                  },
                  {
                    id: 'A4',
                    title: 'A4 Tax Invoice Sheet',
                    desc: 'Full page wholesale / GST invoice'
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm({ ...form, receiptFormat: opt.id })}
                    className={`p-3.5 rounded-xl border text-left transition ${
                      form.receiptFormat === opt.id
                        ? 'bg-[#7A535A] text-[#FFF8EF] border-[#7A535A]'
                        : 'bg-[#F1F7F7]/60 text-[#3A2A2D] border-[#DDD3D3] hover:bg-[#D5E5E5]/60'
                    }`}
                  >
                    <div className="font-extrabold text-xs">{opt.title}</div>
                    <div
                      className={`text-[10px] mt-0.5 ${
                        form.receiptFormat === opt.id ? 'text-[#F2D2D4]' : 'text-[#5D6B6B]'
                      }`}
                    >
                      {opt.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#5D6B6B] mb-1">Custom Invoice Footer Note</label>
              <textarea
                rows={2}
                placeholder="e.g. Dhanyawaad! Dobara padharein."
                value={form.invoiceFooter}
                onChange={(e) => setForm({ ...form, invoiceFooter: e.target.value })}
                className="w-full bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl px-3.5 py-2 text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 bg-[#7A535A] hover:bg-[#3A2A2D] disabled:opacity-50 text-[#FFF8EF] font-extrabold py-3.5 rounded-xl text-xs shadow-sm transition"
            >
              <Save size={15} />
              {saving ? 'Saving Store Settings...' : 'Save Store Branding & UPI QR'}
            </button>
          </form>

          {/* RIGHT (5 Cols): Live Thermal Receipt & Dynamic QR Preview */}
          <div className="lg:col-span-5 bg-[#F1F7F7] border border-[#DDD3D3] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#3A2A2D]">Live Receipt & QR Preview</h3>
              <span className="text-[10px] font-extrabold bg-white border border-[#DDD3D3] px-2.5 py-0.5 rounded-full text-[#7A535A]">
                {form.receiptFormat} FORMAT
              </span>
            </div>

            {/* Simulated Thermal Slip */}
            <div
              className={`mx-auto bg-white border-2 border-dashed border-[#C88A93] rounded-xl p-5 shadow-xs font-mono text-xs text-[#3A2A2D] space-y-3 transition-all ${
                form.receiptFormat === '80MM' ? 'max-w-[300px]' : 'w-full'
              }`}
            >
              <div className="text-center border-b border-dashed border-[#DDD3D3] pb-3 space-y-1">
                <div className="text-sm font-black uppercase tracking-wide">
                  {form.shopName || 'YOUR SHOP NAME'}
                </div>
                {form.shopAddress && (
                  <div className="text-[10px] text-[#5D6B6B]">{form.shopAddress}</div>
                )}
                {form.phone && <div className="text-[10px] text-[#5D6B6B]">Ph: {form.phone}</div>}
                {form.gstin && (
                  <div className="text-[10px] font-bold text-[#7A535A]">GSTIN: {form.gstin}</div>
                )}
              </div>

              <div className="flex justify-between text-[10px] text-[#5D6B6B]">
                <span>INV-SAMPLE01</span>
                <span>25 Nov 2026</span>
              </div>

              <div className="border-y border-dashed border-[#DDD3D3] py-2 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Basmati Rice 5kg &times; 1</span>
                  <span>₹450.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Mustard Oil 1L &times; 2</span>
                  <span>₹320.00</span>
                </div>
              </div>

              <div className="flex justify-between font-black text-sm">
                <span>NET PAYABLE</span>
                <span className="text-[#7A535A]">₹770.00</span>
              </div>

              {/* Dynamic UPI QR Section */}
              {form.upiId ? (
                <div className="pt-2 border-t border-dashed border-[#DDD3D3] text-center space-y-1.5">
                  <div className="text-[10px] font-bold uppercase text-[#5D6B6B]">
                    Scan & Pay via UPI (GPay / PhonePe / Paytm)
                  </div>
                  <img
                    src={qrImageUrl}
                    alt="Store UPI QR"
                    className="w-28 h-28 mx-auto rounded-lg border border-[#DDD3D3] p-1 bg-white"
                  />
                  <div className="text-[10px] font-bold text-[#3A2A2D]">{form.upiId}</div>
                </div>
              ) : (
                <div className="pt-2 border-t border-dashed border-[#DDD3D3] text-center text-[10px] text-[#5D6B6B]">
                  Left form mein UPI ID daalte hi yahan live payment QR code ban jayega
                </div>
              )}

              <div className="text-center text-[10px] text-[#5D6B6B] pt-2 border-t border-dashed border-[#DDD3D3]">
                {form.invoiceFooter || 'Dhanyawaad! Dobara padharein.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}