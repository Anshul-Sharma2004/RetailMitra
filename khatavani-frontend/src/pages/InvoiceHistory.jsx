import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import {
  Receipt,
  Search,
  RefreshCw,
  Printer,
  Eye,
  IndianRupee,
  FileText,
  CreditCard,
  X
} from 'lucide-react';

export default function InvoiceHistory() {
  const { user } = useAuth();
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState('ALL'); // ALL | CASH | UPI | UDHAAR
  const [selectedBill, setSelectedBill] = useState(null);

  const fetchSales = async () => {
    setLoading(true);
    try {
      const res = await api.getAllSales();
      setSales(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to fetch sales history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // Filtered Invoices
  const filteredSales = sales.filter((s) => {
    const inv = (s.invoiceNo || '').toLowerCase();
    const cust = (s.customer?.name || 'Walk-in Customer').toLowerCase();
    const matchesSearch =
      inv.includes(searchQuery.toLowerCase()) || cust.includes(searchQuery.toLowerCase());

    if (modeFilter === 'ALL') return matchesSearch;
    return matchesSearch && s.paymentMode === modeFilter;
  });

  // Summary KPIs
  const totalRevenue = sales.reduce((sum, s) => sum + Number(s.netAmount || 0), 0);
  const udhaarTotal = sales
    .filter((s) => s.paymentMode === 'UDHAAR')
    .reduce((sum, s) => sum + Number(s.netAmount || 0), 0);
  const cashUpiTotal = totalRevenue - udhaarTotal;

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-[#FFF8EF] min-h-screen text-[#3A2A2D]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#3A2A2D]">
            Sales & Invoice History
          </h2>
          <p className="text-xs text-[#5D6B6B] mt-0.5">
            Search past customer bills, inspect purchased items, and print duplicate receipts
          </p>
        </div>

        <button
          onClick={fetchSales}
          className="flex items-center gap-1.5 text-xs font-bold bg-[#F1F7F7] border border-[#DDD3D3] px-4 py-2.5 rounded-xl text-[#3A2A2D] hover:bg-[#D5E5E5] transition"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin text-[#7A535A]' : ''} />
          Refresh Ledger
        </button>
      </div>

      {/* Top 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#DDD3D3] shadow-xs">
          <div className="flex items-center justify-between text-[#5D6B6B] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Billed Volume</span>
            <div className="p-2 rounded-xl bg-[#F2D2D4]/70 text-[#7A535A]">
              <IndianRupee size={15} />
            </div>
          </div>
          <h4 className="text-2xl font-black text-[#3A2A2D]">
            ₹{totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h4>
          <p className="text-[11px] text-[#5D6B6B] mt-1 font-semibold">
            Across {sales.length} total invoices
          </p>
        </div>

        <div className="bg-[#F1F7F7] p-5 rounded-2xl border border-[#B0D7D8] shadow-xs">
          <div className="flex items-center justify-between text-[#5D6B6B] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Cash & UPI Settled</span>
            <div className="p-2 rounded-xl bg-white text-emerald-700">
              <CreditCard size={15} />
            </div>
          </div>
          <h4 className="text-2xl font-black text-emerald-800">
            ₹{cashUpiTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h4>
          <p className="text-[11px] text-[#5D6B6B] mt-1 font-semibold">Instant counter collection</p>
        </div>

        <div className="bg-[#F7CBCA]/35 p-5 rounded-2xl border border-[#C88A93]/60 shadow-xs">
          <div className="flex items-center justify-between text-[#7A535A] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Billed on Udhaar</span>
            <div className="p-2 rounded-xl bg-[#F2D2D4] text-[#7A535A]">
              <FileText size={15} />
            </div>
          </div>
          <h4 className="text-2xl font-black text-[#7A535A]">
            ₹{udhaarTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </h4>
          <p className="text-[11px] text-[#7A535A] mt-1 font-bold">Synced with Udhaar Khata</p>
        </div>
      </div>

      {/* Filter Bar & Invoices Table */}
      <div className="bg-white border border-[#DDD3D3] rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-[#F1F7F7]/60 border-b border-[#DDD3D3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Receipt size={16} className="text-[#7A535A]" />
            <h3 className="text-sm font-extrabold text-[#3A2A2D]">
              All Generated Invoices ({filteredSales.length})
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-60">
              <Search size={13} className="absolute left-3 top-2.5 text-[#5D6B6B]" />
              <input
                type="text"
                placeholder="Search invoice no or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#DDD3D3] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#3A2A2D] focus:outline-none focus:border-[#7A535A]"
              />
            </div>

            <div className="bg-white border border-[#DDD3D3] rounded-xl p-1 flex text-[11px] font-bold">
              {['ALL', 'CASH', 'UPI', 'UDHAAR'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setModeFilter(mode)}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    modeFilter === mode
                      ? 'bg-[#7A535A] text-[#FFF8EF]'
                      : 'text-[#5D6B6B] hover:text-[#3A2A2D]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FFF8EF] border-b border-[#DDD3D3] text-[#5D6B6B] font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3.5 px-5">Invoice No</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4 text-center">Payment Mode</th>
                <th className="py-3.5 px-4 text-right">Net Amount</th>
                <th className="py-3.5 px-5 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD3D3]/60">
              {filteredSales.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-[#5D6B6B]">
                    Koi invoice record nahi mila. Billing Counter se naya bill banayein.
                  </td>
                </tr>
              ) : (
                filteredSales.map((bill) => {
                  const formattedDate = bill.createdAt
                    ? new Date(bill.createdAt).toLocaleString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : 'Recent';

                  return (
                    <tr key={bill.id} className="hover:bg-[#FFF8EF]/80 transition-colors">
                      <td className="py-3.5 px-5 font-mono font-extrabold text-[#3A2A2D]">
                        {bill.invoiceNo}
                      </td>
                      <td className="py-3.5 px-4 text-[#5D6B6B]">{formattedDate}</td>
                      <td className="py-3.5 px-4 font-bold text-[#3A2A2D]">
                        {bill.customer?.name || 'Walk-in Customer'}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                            bill.paymentMode === 'UDHAAR'
                              ? 'bg-[#F7CBCA]/70 text-[#7A535A] border-[#C88A93]'
                              : 'bg-[#D5E5E5] text-[#3A2A2D] border-[#B0D7D8]'
                          }`}
                        >
                          {bill.paymentMode}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-black text-sm text-[#3A2A2D]">
                        ₹{Number(bill.netAmount || 0).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        <button
                          onClick={() => setSelectedBill(bill)}
                          className="inline-flex items-center gap-1.5 bg-[#F1F7F7] hover:bg-[#7A535A] text-[#3A2A2D] hover:text-[#FFF8EF] border border-[#DDD3D3] px-3 py-1.5 rounded-xl font-bold text-[11px] transition"
                        >
                          <Eye size={13} /> View / Print
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Duplicate Thermal Receipt Modal */}
      {selectedBill && (
        <div className="fixed inset-0 bg-[#3A2A2D]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-[#DDD3D3] space-y-4">
            <div className="flex items-center justify-between border-b border-dashed border-[#DDD3D3] pb-3">
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-[#3A2A2D]">
                  {user?.shopName || 'Khatavani Retail Store'}
                </h3>
                <p className="text-[11px] text-[#5D6B6B]">Duplicate Tax / Retail Receipt</p>
              </div>
              <button
                onClick={() => setSelectedBill(null)}
                className="p-1.5 rounded-lg text-[#5D6B6B] hover:bg-[#F1F7F7]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="text-xs space-y-1 text-[#5D6B6B]">
              <div className="flex justify-between">
                <span>Invoice No:</span>
                <strong className="font-mono text-[#3A2A2D]">{selectedBill.invoiceNo}</strong>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <strong className="text-[#3A2A2D]">
                  {selectedBill.customer?.name || 'Walk-in Customer'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Payment Mode:</span>
                <strong className="text-[#7A535A]">{selectedBill.paymentMode}</strong>
              </div>
            </div>

            {/* Items Breakdown if present */}
            <div className="border-y border-dashed border-[#DDD3D3] py-2.5 space-y-1.5 text-xs">
              {Array.isArray(selectedBill.items) && selectedBill.items.length > 0 ? (
                selectedBill.items.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="text-[#3A2A2D]">
                      {item.product?.name || 'Item'} &times; {item.quantity}
                    </span>
                    <span className="font-bold text-[#3A2A2D]">
                      ₹{Number(item.subtotal || 0).toFixed(2)}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-[11px] text-[#5D6B6B] text-center">
                  Consolidated Counter Bill
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-sm font-black text-[#3A2A2D]">
              <span>GRAND TOTAL</span>
              <span className="text-lg text-[#7A535A]">
                ₹{Number(selectedBill.netAmount || 0).toFixed(2)}
              </span>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handlePrintReceipt}
                className="flex-1 flex items-center justify-center gap-1.5 bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] font-extrabold py-2.5 rounded-xl text-xs transition"
              >
                <Printer size={14} /> Print Receipt
              </button>
              <button
                onClick={() => setSelectedBill(null)}
                className="px-4 py-2.5 border border-[#DDD3D3] rounded-xl text-xs font-bold text-[#5D6B6B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}