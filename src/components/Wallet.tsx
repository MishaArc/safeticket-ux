import { Wallet as WalletIcon, Copy, ExternalLink, CheckCircle2, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';

const transactions = [
  {
    id: 1,
    type: 'purchase',
    description: 'Nákup lístka - Martin Garrix Live',
    amount: '-48.30',
    date: '15. november 2024, 14:23',
    status: 'Confirmed',
    txHash: '0x98F1...22AA',
  },
  {
    id: 2,
    type: 'purchase',
    description: 'Nákup lístka - Pohoda Festival 2025',
    amount: '-92.30',
    date: '10. november 2024, 09:15',
    status: 'Confirmed',
    txHash: '0x7A2B...33CC',
  },
  {
    id: 3,
    type: 'purchase',
    description: 'Nákup lístka - Strapo Košice',
    amount: '-31.30',
    date: '5. november 2024, 18:45',
    status: 'Confirmed',
    txHash: '0x4E9D...11FF',
  },
  {
    id: 4,
    type: 'sale',
    description: 'Predaj lístka - Summer Festival',
    amount: '+45.00',
    date: '1. november 2024, 12:30',
    status: 'Confirmed',
    txHash: '0x2C8A...44EE',
  },
];

export function Wallet() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-gray-900 mb-8 md:mb-10 text-2xl md:text-3xl font-bold">Peňaženka</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 md:mb-10">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
            <div className="border border-white/10 absolute inset-0 rounded-2xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-6 relative z-10">
              <div>
                <div className="text-blue-100 mb-1 font-medium text-sm">Pripojená peňaženka</div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xl md:text-2xl font-bold tracking-tight">0xAbc...1234</span>
                  <button
                    onClick={() => handleCopy('0xAbc1234567890abcdef1234567890abcdef1234')}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                    title="Kopírovať adresu"
                  >
                    {copied ? (
                      <CheckCircle2 className="w-4 h-4 text-green-300" />
                    ) : (
                      <Copy className="w-4 h-4 text-white" />
                    )}
                  </button>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors text-xs font-medium ml-2 bg-white/10 px-2 py-1 rounded-full"
                  >
                    Etherscan
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center hidden md:flex">
                <WalletIcon className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 relative z-10 pt-4 border-t border-white/10">
              <div>
                <div className="text-blue-100 text-xs mb-1 font-medium uppercase tracking-wider">Zostatok</div>
                <div className="text-white text-xl md:text-2xl font-bold">0.245 ETH</div>
                <div className="text-blue-200 text-xs font-medium">~425.60 €</div>
              </div>
              <div>
                <div className="text-blue-100 text-xs mb-1 font-medium uppercase tracking-wider">Lístky</div>
                <div className="text-white text-xl md:text-2xl font-bold">3</div>
                <div className="text-blue-200 text-xs font-medium">Aktívne</div>
              </div>
              <div>
                <div className="text-blue-100 text-xs mb-1 font-medium uppercase tracking-wider">Sieť</div>
                <div className="text-white text-xl md:text-2xl font-bold">L2</div>
                <div className="text-blue-200 text-xs font-medium">Ethereum</div>
              </div>
            </div>

            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            <div className="absolute top-12 left-12 w-20 h-20 bg-blue-500/30 rounded-full blur-xl"></div>
          </div>
        </div>

        <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          <button className="w-full flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <ArrowDownRight className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="text-gray-900 font-bold text-sm">Dobiť peňaženku</div>
              <div className="text-gray-500 text-xs">Pridať ETH</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all group shadow-sm">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <div className="text-gray-900 font-bold text-sm">Vybrať</div>
              <div className="text-gray-500 text-xs">Poslať ETH</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all group shadow-sm">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <RefreshCw className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-left">
              <div className="text-gray-900 font-bold text-sm">Odpojiť</div>
              <div className="text-gray-500 text-xs">Zmeniť peňaženku</div>
            </div>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-900 text-xl font-bold">História transakcií</h2>
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
            <RefreshCw className="w-4 h-4" />
            Obnoviť
          </button>
        </div>

        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 bg-gray-50/50 hover:bg-gray-50 rounded-xl transition-colors gap-3 border border-transparent hover:border-gray-200"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${tx.type === 'purchase'
                  ? 'bg-red-50 text-red-600'
                  : 'bg-green-50 text-green-600'
                  }`}>
                  {tx.type === 'purchase' ? (
                    <ArrowDownRight className="w-5 h-5" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="text-gray-900 font-semibold text-sm line-clamp-1">{tx.description}</div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-gray-500 font-medium">{tx.date}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="w-3 h-3" />
                      <span className="font-bold uppercase">{tx.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 sm:pl-4 sm:border-l sm:border-gray-200/50">
                <div className={`text-right font-bold font-mono ${tx.type === 'purchase' ? 'text-red-900' : 'text-green-900'
                  }`}>
                  {tx.amount} €
                </div>
                <a
                  href="#"
                  className="text-gray-400 hover:text-blue-600 transition-colors"
                  title="Zobraziť hash transakcie"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-gray-900 mb-3 font-semibold">O blockchain peňaženke</h3>
        <p className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base">
          Tvoja peňaženka je bezpečne pripojená cez MetaMask alebo WalletConnect.
          Všetky transakcie sú overené na Ethereum blockchain sieti a sú transparentné a nevratné.
        </p>
        <p className="text-gray-600 text-sm font-medium">
          SafeTicket nikdy nemá prístup k tvojim súkromným kľúčom. Len ty máš kontrolu nad svojimi aktívami.
        </p>
      </div>
    </div>
  );
}