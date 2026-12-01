import React, { useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Lock,
  Mail,
  Store,
  Phone,
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
  ArrowLeft,
  Play
} from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const [authMode, setAuthMode] = useState('LOGIN');
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser, loginAsDemo } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    shopName: '',
    phone: '',
    otp: '',
    newPassword: '',
    role: 'ROLE_SHOPKEEPER'
  });

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const switchAuthMode = (nextMode) => {
    setAuthMode(nextMode);
    setError('');
    setSuccessMsg('');
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (authMode === 'LOGIN') {
        const res = await api.login({
          email: formData.email,
          password: formData.password
        });
        loginUser(res.data);
        if (onSuccess) onSuccess();
        onClose();
      } else if (authMode === 'REGISTER') {
        const res = await api.register({
          email: formData.email,
          password: formData.password,
          shopName: formData.shopName,
          phone: formData.phone,
          role: 'ROLE_SHOPKEEPER'
        });
        loginUser(res.data, { shopName: formData.shopName });
        if (onSuccess) onSuccess();
        onClose();
      } else if (authMode === 'FORGOT_STEP_1') {
        await api.forgotPassword(formData.email);
        setSuccessMsg(`OTP sent to: ${formData.email}`);
        setAuthMode('FORGOT_STEP_2');
      } else if (authMode === 'FORGOT_STEP_2') {
        await api.resetPassword({
          email: formData.email,
          otp: formData.otp,
          newPassword: formData.newPassword
        });
        setSuccessMsg('Password changed successfully! Please login with your new password.');
        setAuthMode('LOGIN');
        setFormData({ ...formData, password: '', otp: '', newPassword: '' });
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || err.message || 'Operation failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoStart = () => {
    loginAsDemo();
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2A2D]/50 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border-2 border-[#DDD3D3] overflow-hidden my-auto"
      >
        {/* Top Header Strip with Close (X) Button */}
        <div className="bg-[#F1F7F7] px-6 pt-6 pb-5 border-b border-[#DDD3D3] text-center relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Modal"
            title="Close"
            className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white hover:bg-[#F7CBCA] text-[#3A2A2D] hover:text-[#7A535A] border border-[#DDD3D3] flex items-center justify-center transition shadow-2xs"
          >
            <X size={18} strokeWidth={2.5} />
          </button>

          <div className="w-12 h-12 bg-gradient-to-tr from-[#3A2A2D] via-[#7A535A] to-[#C88A93] rounded-2xl mx-auto flex items-center justify-center text-[#FFF8EF] font-black text-xl shadow-md mb-3">
            K
          </div>

          <h2 className="text-xl font-black text-[#3A2A2D]">
            {authMode === 'LOGIN' && 'Shopkeeper Login'}
            {authMode === 'REGISTER' && 'Register New Shop'}
            {authMode === 'FORGOT_STEP_1' && 'Reset Password'}
            {authMode === 'FORGOT_STEP_2' && 'Enter Verification Code'}
          </h2>
          <p className="text-xs font-medium text-[#5D6B6B] mt-1">
            {authMode === 'LOGIN' && 'Login to access your store counter & ledger'}
            {authMode === 'REGISTER' && '7 Days Free Trial with Khatavani.ai Retail OS'}
            {authMode === 'FORGOT_STEP_1' && 'Enter registered email to receive verification OTP'}
            {authMode === 'FORGOT_STEP_2' && 'Enter 6-digit OTP received on email'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-7">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#F7CBCA]/60 border border-[#C88A93] flex items-center gap-2 text-[#3A2A2D] font-semibold text-xs">
              <AlertCircle size={16} className="text-[#7A535A] shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-[#D5E5E5]/80 border border-[#B0D7D8] flex items-center gap-2 text-[#3A2A2D] font-semibold text-xs">
              <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {authMode === 'REGISTER' && (
              <>
                <div>
                  <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                    Dukaan Ka Naam (Shop Name)
                  </label>
                  <div className="relative mt-1">
                    <Store className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                    <input
                      type="text"
                      required
                      placeholder="Sharma Daily Mart"
                      value={formData.shopName}
                      onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] font-medium focus:outline-none focus:border-[#7A535A] focus:bg-white transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                    Mobile Number
                  </label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                    <input
                      type="tel"
                      required
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] font-medium focus:outline-none focus:border-[#7A535A] focus:bg-white transition"
                    />
                  </div>
                </div>
              </>
            )}

            {authMode !== 'FORGOT_STEP_2' && (
              <div>
                <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                  Shopkeeper Email
                </label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                  <input
                    type="email"
                    required
                    placeholder="sharma.kirana@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] font-medium focus:outline-none focus:border-[#7A535A] focus:bg-white transition"
                  />
                </div>
              </div>
            )}

            {(authMode === 'LOGIN' || authMode === 'REGISTER') && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                    Password
                  </label>
                  {authMode === 'LOGIN' && (
                    <button
                      type="button"
                      onClick={() => switchAuthMode('FORGOT_STEP_1')}
                      className="text-[11px] text-[#7A535A] hover:text-[#3A2A2D] font-extrabold hover:underline"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>

                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-11 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] font-medium focus:outline-none focus:border-[#7A535A] focus:bg-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                    className="absolute right-3 top-2.5 p-0.5 text-[#5D6B6B] hover:text-[#7A535A] transition focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} className="text-[#7A535A]" /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {authMode === 'FORGOT_STEP_2' && (
              <>
                <div>
                  <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                    Enter 6-Digit OTP
                  </label>
                  <div className="relative mt-1">
                    <KeyRound className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                    <input
                      type="text"
                      maxLength="6"
                      required
                      placeholder="123456"
                      value={formData.otp}
                      onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] tracking-widest font-mono font-bold focus:outline-none focus:border-[#7A535A] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-[#5D6B6B] uppercase tracking-wider">
                    Create New Password
                  </label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3.5 top-3 text-[#7A535A]" size={16} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Naya password daalein"
                      value={formData.newPassword}
                      onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                      className="w-full pl-10 pr-11 py-2.5 bg-[#F1F7F7]/70 border border-[#DDD3D3] rounded-xl text-[#3A2A2D] font-medium focus:outline-none focus:border-[#7A535A] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex="-1"
                      className="absolute right-3 top-2.5 p-0.5 text-[#5D6B6B] hover:text-[#7A535A] transition"
                    >
                      {showPassword ? <EyeOff size={18} className="text-[#7A535A]" /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-3 bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md transition disabled:opacity-50"
            >
              {loading
                ? 'Processing...'
                : authMode === 'LOGIN'
                ? 'Login to Store Counter'
                : authMode === 'REGISTER'
                ? 'Register Shop & Start Free Trial'
                : authMode === 'FORGOT_STEP_1'
                ? 'Send Verification OTP'
                : 'Set New Password & Login'}
              <ArrowRight size={15} />
            </button>

            {authMode === 'LOGIN' && (
              <button
                type="button"
                onClick={handleDemoStart}
                className="w-full flex items-center justify-center gap-2 bg-[#F1F7F7] hover:bg-[#D5E5E5] text-[#3A2A2D] border border-[#B0D7D8] font-extrabold py-2.5 rounded-xl text-xs transition"
              >
                <Play size={13} className="text-[#7A535A] fill-current" />
                1-Click Demo Shopkeeper Login
              </button>
            )}
          </form>

          <div className="mt-5 pt-3 border-t border-[#F1F7F7] text-center">
            {authMode === 'LOGIN' && (
              <button
                type="button"
                onClick={() => switchAuthMode('REGISTER')}
                className="text-xs text-[#7A535A] hover:text-[#3A2A2D] font-extrabold hover:underline"
              >
                Nayi Dukaan Hai? Register New Store
              </button>
            )}
            {authMode === 'REGISTER' && (
              <button
                type="button"
                onClick={() => switchAuthMode('LOGIN')}
                className="text-xs text-[#7A535A] hover:text-[#3A2A2D] font-extrabold hover:underline"
              >
                Pehle se account hai? Login here
              </button>
            )}
            {(authMode === 'FORGOT_STEP_1' || authMode === 'FORGOT_STEP_2') && (
              <button
                type="button"
                onClick={() => switchAuthMode('LOGIN')}
                className="inline-flex items-center gap-1 text-xs text-[#5D6B6B] hover:text-[#7A535A] font-extrabold transition"
              >
                <ArrowLeft size={13} /> Back to Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}