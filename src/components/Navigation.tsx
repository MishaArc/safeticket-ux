import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ticket, Wallet, Menu, X } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Domov' },
    { path: '/podujatia', label: 'Podujatia' },
    { path: '/moje-listky', label: 'Moje lístky' },
    { path: '/penazenka', label: 'Peňaženka' },
    { path: '/profil', label: 'Profil' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Ticket className="w-6 h-6 text-white" />
          </div>
          <span className="text-gray-900 font-bold text-xl hidden lg:block">SafeTicket</span>
        </Link>

        <div className="hidden sm:flex items-center gap-1 md:gap-4 lg:gap-8 overflow-x-auto no-scrollbar mask-gradient px-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition-colors text-sm font-medium whitespace-nowrap px-3 py-2 rounded-md ${isActive(item.path)
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-3 px-3 py-2 bg-green-50 rounded-lg border border-green-200 flex-shrink-0">
          <Wallet className="w-5 h-5 text-green-600" />
          <div className="flex flex-col hidden md:flex">
            <span className="text-green-900 text-sm font-medium">Peňaženka pripojená</span>
            <span className="text-green-700 text-xs font-mono">0xAbc...1234</span>
          </div>
        </div>

        <div className="sm:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden border-t border-gray-100 bg-white absolute w-full left-0 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(item.path)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3 px-3 py-2 bg-green-50 rounded-lg border border-green-200">
                <Wallet className="w-5 h-5 text-green-600" />
                <div className="flex flex-col">
                  <span className="text-green-900 text-sm font-medium">Peňaženka pripojená</span>
                  <span className="text-green-700 text-xs font-mono">0xAbc...1234</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
