import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onShowAuth: (mode: 'login' | 'register') => void;
}

const Header: React.FC<HeaderProps> = ({ onShowAuth }) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Left - Logo and nav */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <img src="/images/logo.jpg" alt="Company Logo" className="h-12 w-auto"/>
              <span className="ml-2 text-2xl font-bold text-gray-900">BLUESTOCK</span>
            </div>
            <nav className="hidden md:ml-8 md:flex md:space-x-8">
              {['PRODUCTS', 'PRICING', 'COMMUNITY'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                >
                  {link}
                </a>
              ))}
              {['MEDIA', 'SUPPORT'].map((dropdown) => (
                <div key={dropdown} className="relative group">
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium flex items-center"
                  >
                    {dropdown}
                    <svg
                      className="ml-1 h-3 w-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 
                           1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>
              ))}
            </nav>
          </div>

          {/* Right - Auth & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 text-sm font-medium">{user.name}</span>
                <button
                  onClick={logout}
                  className="text-gray-600 hover:text-red-600 text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={() => onShowAuth('login')}
                  className="text-gray-600 hover:text-gray-900 text-sm font-medium"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onShowAuth('register')}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  Sign Up Now
                </button>
              </div>
            )}
            {/* Mobile menu button */}
            <button onClick={toggleMobileMenu} className="md:hidden">
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {['PRODUCTS', 'PRICING', 'COMMUNITY', 'MEDIA', 'SUPPORT'].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-gray-600 hover:text-gray-900 text-sm font-medium"
            >
              {item}
            </a>
          ))}

          {user ? (
            <div className="pt-2 space-y-2">
              <div className="text-gray-700 text-sm font-medium">{user.name}</div>
              <button
                onClick={logout}
                className="text-red-600 text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  onShowAuth('login');
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  onShowAuth('register');
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
              >
                Sign Up Now
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
