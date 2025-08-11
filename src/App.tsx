import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import IPOCard from './components/IPOCard';
import FAQ from './components/FAQ';
import AuthModal from './components/AuthModal';
import { AuthProvider, useAuth } from './contexts/AuthContext';

interface IPO {
  id: string;
  company_name: string;
  symbol: string;
  price_band: string;
  open_date: string;
  close_date: string;
  issue_size: string;
  issue_type: string;
  listing_date: string;
  status: string;
  logo_url?: string;
}

const AppContent: React.FC = () => {
  const [ipos, setIpos] = useState<IPO[]>([]);
  const [loading, setLoading] = useState(true);
  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: 'login' | 'register';
  }>({ isOpen: false, mode: 'login' });

  const { user, token } = useAuth();

  // Extended IPO data with 12 cards
  const mockIpos: IPO[] = [
    {
      id: '1',
      company_name: 'Nova Agritech Ltd.',
      symbol: 'NOVA',
      price_band: 'Rs 39 - 41',
      open_date: '2024-01-22',
      close_date: '2024-01-24',
      issue_size: '143.81 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-01-30',
      status: 'Not Issued',
      logo_url :'/images/nova.png'
    },
    {
      id: '2',
      company_name: 'EPACK Durable Ltd.',
      symbol: 'EPACK',
      price_band: 'Rs 218 - 230',
      open_date: '2024-01-19',
      close_date: '2024-01-23',
      issue_size: '640.05 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-01-29',
      status: 'Not Issued',
      logo_url: '/images/epack.jpg'
    },
    {
      id: '3',
      company_name: 'RK Swamy Ltd.',
      symbol: 'RKSWAMY',
      price_band: 'Not Issued',
      open_date: 'Not Issued',
      close_date: 'Not Issued',
      issue_size: 'Not Issued',
      issue_type: 'Book Built',
      listing_date: 'Not Issued',
      status: 'Not Issued',
      logo_url: '/images/rkswamy.jpg'
    },
    {
      id: '4',
      company_name: 'Orvital Story Ltd.',
      symbol: '',
      price_band: 'Rs 25 - 250',
      open_date: '2024-01-22',
      close_date: '2024-01-26',
      issue_size: '640.46 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-01',
      status: 'Not Issued',
      logo_url: '/images/oyo.png'
    },
    {
      id: '5',
      company_name: 'Imagine marketing Ltd.',
      symbol: 'IMAGERIC',
      price_band: 'Rs 150 - 160',
      open_date: '2024-01-25',
      close_date: '2024-01-29',
      issue_size: '300 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-05',
      status: 'Not Issued',
      logo_url: '/images/boat.png'
    },
    {
      id: '6',
      company_name: 'Kids Clinic India Ltd.',
      symbol: 'KALA',
      price_band: 'Rs 100 - 110',
      open_date: '2024-01-28',
      close_date: '2024-02-01',
      issue_size: '250 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-08',
      status: 'Not Issued',
      logo_url: '/images/cloudnine.jpg'
    },
    {
      id: '7',
      company_name: 'OLA Electric Systems Ltd.',
      symbol: 'OLAELECTRIC',
      price_band: 'Rs 76 - 85',
      open_date: '2024-02-01',
      close_date: '2024-02-05',
      issue_size: '5500 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-12',
      status: 'Not Issued',
      logo_url: '/images/ola electric.png'
    },
    {
      id: '8',
      company_name: 'One Mobikwik Systems Ltd.',
      symbol: 'JAITRANS',
      price_band: 'Rs 45 - 50',
      open_date: '2024-02-05',
      close_date: '2024-02-09',
      issue_size: '180 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-15',
      status: 'Not Issued',
      logo_url: '/images/mobik.png'
    },
    {
      id: '9',
      company_name: 'Le Travenues Technology',
      symbol: 'TECHNOLOGY',
      price_band: 'Rs 300 - 320',
      open_date: '2024-02-20',
      close_date: '2024-02-24',
      issue_size: '800 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-03-01',
      status: 'Not Issued',
      logo_url: '/images/ixigo.png'
    },
    {
      id: '10',
      company_name: 'CMR Green Technologies',
      symbol: 'CMRGREEN',
      price_band: 'Rs 200 - 220',
      open_date: '2024-02-08',
      close_date: '2024-02-12',
      issue_size: '450 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-18',
      status: 'Not Issued',
      logo_url: '/images/cmr.jpg'
    },
    {
      id: '11',
      company_name: 'Wellness Forever',
      symbol: 'WELLNESS',
      price_band: 'Rs 150 - 165',
      open_date: '2024-02-12',
      close_date: '2024-02-16',
      issue_size: '320 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-22',
      status: 'Not Issued',
      logo_url: '/images/wellness.png'
    },
    {
      id: '12',
      company_name: 'PKH Ventures Ltd.',
      symbol: 'PKHVENTURES',
      price_band: 'Rs 90 - 100',
      open_date: '2024-02-15',
      close_date: '2024-02-19',
      issue_size: '275 Cr.',
      issue_type: 'Book Built',
      listing_date: '2024-02-25',
      status: 'Not Issued',
      logo_url: '/images/pkh.jpg'
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setIpos(mockIpos);
      setLoading(false);
    }, 1000);
  }, []);

  const handleShowAuth = (mode: 'login' | 'register') => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleSubscribe = async (ipoId: string) => {
    if (!user) {
      handleShowAuth('login');
      return;
    }

    try {
      const response = await fetch(`/api/ipo/${ipoId}/subscribe`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      
      if (response.ok) {
        alert('Successfully subscribed to IPO!');
      } else {
        alert(data.error || 'Failed to subscribe');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading IPOs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onShowAuth={handleShowAuth} />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-sm text-700">
            <span className="text-indigo-600">BlueStock</span> &gt; <span className="text-indigo-600">IPO</span> &gt; UPCOMING IPO
          </div>
        </div>
      </div>
      
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upcoming IPO</h1>
          <p className="text-600 ">
            Companies that have filed an IPO with SEBI. Few details might be disclosed by the companies later.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ipos.map((ipo) => (
            <IPOCard
              key={ipo.id}
              ipo={ipo}
              onSubscribe={handleSubscribe}
            />
          ))}
        </div>
      </main>

      <FAQ />

      <footer className="bg-white border-t py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Add / Extend Footer</h2>
          <p className="text-gray-600">© 2024 BlueStock. All rights reserved.</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        initialMode={authModal.mode}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;