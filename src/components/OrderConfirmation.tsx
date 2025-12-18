import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, ExternalLink, Home, Ticket, ListChecks } from 'lucide-react';

export function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state || {
    event: {
      name: 'Martin Garrix Live - Bratislava',
      date: '15. december 2024, 20:00',
      venue: 'Zimný štadión Ondreja Nepelu',
    },
    transactionHash: '0x98F1...22AA',
    ticketId: '123456',
  };

  return (
    <div className="max-w-[1440px] mx-auto px-12 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-gray-900 mb-4">Objednávka úspešná!</h1>
          <p className="text-gray-600 text-xl">
            Tvoj lístok bol vydaný na blockchaine a nájdeš ho v sekcii "Moje lístky".
          </p>
        </div>

        <div className="bg-white rounded-2xl p-10 border border-gray-200 mb-8 shadow-sm">
          <h2 className="text-gray-900 mb-6">Detaily objednávky</h2>

          <div className="space-y-6">
            <div className="pb-6 border-b border-gray-200">
              <div className="text-gray-900 mb-2">{orderData.event.name}</div>
              <div className="text-gray-600">{orderData.event.date}</div>
              <div className="text-gray-600">{orderData.event.venue}</div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-gray-500 text-sm mb-1">Ticket ID</div>
                <div className="text-gray-900 font-mono">#{orderData.ticketId}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm mb-1">Stav</div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-green-700" />
                  <span className="text-green-700">Aktívny</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-10 border border-blue-200 mb-8">
          <h2 className="text-gray-900 mb-6">Blockchain informácie</h2>

          <div className="space-y-4">
            <div className="flex items-start justify-between py-4 border-b border-blue-200/50">
              <span className="text-gray-700">Transaction hash:</span>
              <div className="text-right">
                <div className="text-gray-900 font-mono mb-2">{orderData.transactionHash}</div>
                <a href="#" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm">
                  View on explorer
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-blue-200/50">
              <span className="text-gray-700">Sieť:</span>
              <span className="text-gray-900">Ethereum L2 (testnet)</span>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="text-gray-700">Status transakcie:</span>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-700" />
                <span className="text-green-700">Confirmed</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-100 rounded-lg">
            <p className="text-blue-900 text-sm leading-relaxed">
              Tvoj lístok je teraz bezpečne uložený na blockchaine ako jedinečný token (NFT).
              Nemôže byť skopírovaný ani falšovaný.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-200">
          <p className="text-gray-700 leading-relaxed">
            📧 Potvrdenie objednávky bolo odoslané na tvoj e-mail spolu s inštrukciami
            pre vstup na podujatie.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/listok/123456')}
            className="col-span-1 flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Ticket className="w-5 h-5" />
            Zobraziť lístok
          </button>

          <button
            onClick={() => navigate('/listky')}
            className="col-span-1 flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <ListChecks className="w-5 h-5" />
            Moje lístky
          </button>

          <Link
            to="/"
            className="col-span-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-gray-300 text-gray-900 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Home className="w-5 h-5" />
            Domov
          </Link>
        </div>

        <div className="mt-6 p-5 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-blue-900 leading-relaxed">
            💡 <strong>Tip:</strong> Všetky tvoje zakúpené lístky nájdeš kedykoľvek v sekcii <strong>Moje lístky</strong> v hlavnom menu.
          </p>
        </div>
      </div>
    </div>
  );
}