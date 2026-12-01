import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardOverview from './pages/DashboardOverview';
import BillingPOS from './pages/BillingPOS';
import InvoiceHistory from './pages/InvoiceHistory';
import Inventory from './pages/Inventory';
import UdhaarKhata from './pages/UdhaarKhata';
import StoreSettings from './pages/StoreSettings';
import AiChatModal from './components/AiChatModal';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';

function MainApp() {
  const { user, loginAsDemo } = useAuth();
  const [activeTab, setActiveTab] = useState('pos');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Login hote hi modal close karein aur Demo mode ho toh Overview Dashboard, warna POS par land karein
  useEffect(() => {
    if (user) {
      setIsAuthOpen(false);
      setActiveTab(user.isDemo ? 'dashboard' : 'pos');
    }
  }, [user]);

  if (!user) {
    return (
      <>
        <HomePage
          onOpenAuth={() => setIsAuthOpen(true)}
          onDemoLogin={loginAsDemo}
        />
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onSuccess={() => {
            setIsAuthOpen(false);
            setActiveTab('pos');
          }}
        />
      </>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#FFF8EF]">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAi={() => setIsAiOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header
          onOpenAi={() => setIsAiOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && <DashboardOverview onNavigate={setActiveTab} />}
          {activeTab === 'pos' && <BillingPOS />}
          {activeTab === 'invoices' && <InvoiceHistory />}
          {activeTab === 'inventory' && <Inventory />}
          {activeTab === 'udhaar' && <UdhaarKhata />}
          {activeTab === 'settings' && <StoreSettings />}
        </main>
      </div>

      <AiChatModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={() => {
          setIsAuthOpen(false);
          setActiveTab('pos');
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}