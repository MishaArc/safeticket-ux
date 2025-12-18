import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Wallet, CreditCard, CheckCircle2, AlertCircle } from 'lucide-react';

export function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state || {
    event: {
      name: 'Martin Garrix Live - Bratislava',
      date: '15. december 2024, 20:00',
      venue: 'Zimný štadión Ondreja Nepelu',
    },
    ticketType: { name: 'Standing', price: 45 },
    quantity: 1,
    total: 45,
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('crypto');

  const serviceFee = 2.50;
  const gasFee = 0.80;
  const totalWithFees = orderData.total + serviceFee + gasFee;

  const handleConfirm = () => {
    navigate('/potvrdenie', {
      state: {
        ...orderData,
        transactionHash: '0x98F1...22AA',
        ticketId: '123456',
      }
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-12 py-12">
      <Link to="/podujatie/1" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Späť na detail podujatia
      </Link>

      <h1 className="text-gray-900 mb-10">Košík a platba</h1>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-6">Súhrn objednávky</h2>

            <div className="space-y-4">
              <div>
                <div className="text-gray-900 mb-1">{orderData.event.name}</div>
                <div className="text-gray-600 text-sm">{orderData.event.date}</div>
                <div className="text-gray-600 text-sm">{orderData.event.venue}</div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">Typ lístka:</span>
                  <span className="text-gray-900">{orderData.ticketType.name}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">Počet:</span>
                  <span className="text-gray-900">{orderData.quantity}×</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">Cena za kus:</span>
                  <span className="text-gray-900">{orderData.ticketType.price} €</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-gray-900">Cena lístkov:</span>
                  <div className="text-gray-900">{orderData.total} €</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-6">Údaje kupujúceho</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Meno a priezvisko</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ján Novák"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">E-mail</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jan.novak@email.sk"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-6">Spôsob platby</h2>

            <div className="space-y-4">
              <button
                onClick={() => setPaymentMethod('crypto')}
                className={`w-full p-6 rounded-xl border-2 transition-all text-left ${paymentMethod === 'crypto'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${paymentMethod === 'crypto' ? 'bg-blue-600' : 'bg-gray-100'
                    }`}>
                    <Wallet className={`w-5 h-5 ${paymentMethod === 'crypto' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-900 mb-2">Krypto peňaženka (on-chain platba)</div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Platba prebehne cez vašu blockchain peňaženku. Lístok bude okamžite vydaný ako token.
                    </p>
                  </div>
                  {paymentMethod === 'crypto' && (
                    <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  )}
                </div>
              </button>

              <button
                disabled
                className="w-full p-6 rounded-xl border-2 border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed text-left"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-900 mb-2">Platobná karta</div>
                    <p className="text-gray-500 text-sm">Čoskoro k dispozícii</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
            <h3 className="text-gray-900 mb-4">Blockchain status</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-blue-200/50">
                <span className="text-gray-700">Sieť:</span>
                <span className="text-gray-900">Ethereum L2 (testnet)</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-blue-200/50">
                <span className="text-gray-700">Odhadované poplatky (gas):</span>
                <span className="text-gray-900">~0.80 €</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Čas potvrdenia:</span>
                <span className="text-gray-900">~30 sekúnd</span>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 p-4 bg-blue-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <p className="text-blue-900 text-sm leading-relaxed">
                Po potvrdení platby sa otvorí okno vašej peňaženky. Prosím potvrďte transakciu.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-28 bg-white rounded-2xl p-8 border-2 border-blue-200 shadow-lg">
            <h3 className="text-gray-900 mb-6">Celková suma</h3>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Cena lístkov</span>
                <span className="text-gray-900">{orderData.total.toFixed(2)} €</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Servisný poplatok</span>
                <span className="text-gray-900">{serviceFee.toFixed(2)} €</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Gas fee</span>
                <span className="text-gray-900">{gasFee.toFixed(2)} €</span>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-900">Celkom na úhradu</span>
                  <div className="text-blue-600">{totalWithFees.toFixed(2)} €</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={!formData.name || !formData.email}
              className="w-full py-5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:transform-none text-lg flex items-center justify-center gap-2"
            >
              Ďalší krok: Potvrdiť a zaplatiť
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-sm leading-relaxed">
                Kliknutím na tlačidlo súhlasíte s obchodnými podmienkami a podmienkami použitia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}