import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, User, BadgeCheck, ExternalLink, Copy, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export function TicketDetail() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-12 py-12">
      <Link to="/moje-listky" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Späť na Moje lístky
      </Link>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-10">
            <div className="inline-block px-3 py-1 bg-blue-600 text-white rounded-full text-sm mb-4">
              Koncert
            </div>
            <h1 className="text-gray-900 mb-6">Martin Garrix Live - Bratislava</h1>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-600 text-sm">Dátum a čas</div>
                  <div className="text-gray-900">15. december 2024, 20:00</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-600 text-sm">Miesto</div>
                  <div className="text-gray-900">Zimný štadión O. Nepelu</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-600 text-sm">Typ lístka</div>
                  <div className="text-gray-900">Standing</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center">
                  <BadgeCheck className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-gray-600 text-sm">Stav lístka</div>
                  <div className="text-green-700">Aktívny</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-10 border-2 border-blue-200 text-center">
            <h2 className="text-gray-900 mb-4">Vstupný kód</h2>
            <p className="text-gray-600 mb-8">Ukážte tento kód pri vstupe na podujatie</p>

            <div className="inline-block p-8 bg-white border-4 border-gray-900 rounded-2xl mb-6">
              <div className="w-64 h-64 relative">
                <svg viewBox="0 0 256 256" className="w-full h-full">
                  <rect x="0" y="0" width="70" height="70" fill="black" />
                  <rect x="10" y="10" width="50" height="50" fill="white" />
                  <rect x="20" y="20" width="30" height="30" fill="black" />

                  <rect x="186" y="0" width="70" height="70" fill="black" />
                  <rect x="196" y="10" width="50" height="50" fill="white" />
                  <rect x="206" y="20" width="30" height="30" fill="black" />

                  <rect x="0" y="186" width="70" height="70" fill="black" />
                  <rect x="10" y="196" width="50" height="50" fill="white" />
                  <rect x="20" y="206" width="30" height="30" fill="black" />

                  <rect x="90" y="90" width="20" height="20" fill="black" />
                  <rect x="120" y="90" width="20" height="20" fill="black" />
                  <rect x="90" y="120" width="20" height="20" fill="black" />
                  <rect x="150" y="90" width="20" height="20" fill="black" />
                  <rect x="90" y="150" width="20" height="20" fill="black" />
                  <rect x="120" y="120" width="20" height="20" fill="black" />
                  <rect x="150" y="120" width="20" height="20" fill="black" />
                  <rect x="120" y="150" width="20" height="20" fill="black" />
                  <rect x="150" y="150" width="20" height="20" fill="black" />
                </svg>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full mb-4">
              <BadgeCheck className="w-5 h-5 text-green-700" />
              <span className="text-green-700">On-chain verified</span>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg text-left">
              <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <p className="text-blue-900 text-sm leading-relaxed">
                Kód sa môže pravidelne obnovovať, aby sa zabránilo kopírovaniu.
                Vždy použite aktuálny kód z tejto stránky.
              </p>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
            <h3 className="text-gray-900 mb-3">Dôležité informácie</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 mt-1">•</span>
                <span>Príďte minimálne 30 minút pred začiatkom podujatia</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 mt-1">•</span>
                <span>Nezabudnite si priniesť platný doklad totožnosti</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 mt-1">•</span>
                <span>Screenshot QR kódu nebude akceptovaný - ukážte túto stránku</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-28 space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
              <h3 className="text-gray-900 mb-6">Blockchain informácie</h3>

              <div className="space-y-4">
                <div>
                  <div className="text-gray-600 text-sm mb-2">Ticket ID</div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900 font-mono">#123456</span>
                    <button
                      onClick={() => handleCopy('123456')}
                      className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                      title="Kopírovať"
                    >
                      {copied ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-gray-600 text-sm mb-2">Vlastník (wallet)</div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900 font-mono text-sm">0xAbc...1234</span>
                    <button
                      onClick={() => handleCopy('0xAbc1234567890abcdef1234567890abcdef1234')}
                      className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                      title="Kopírovať"
                    >
                      <Copy className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-gray-600 text-sm mb-2">Smart Contract</div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900 font-mono text-sm">0x98F1...22AA</span>
                    <button
                      onClick={() => handleCopy('0x98F1234567890abcdef1234567890abcdef22AA')}
                      className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                      title="Kopírovať"
                    >
                      <Copy className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-gray-600 text-sm mb-2">Blockchain</div>
                  <div className="text-gray-900">Ethereum L2</div>
                </div>

                <div className="pt-4 border-t border-blue-200">
                  <a
                    href="#"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    View on blockchain explorer
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-100 rounded-lg">
                <p className="text-blue-900 text-sm leading-relaxed">
                  Tvoj lístok je jedinečný token na blockchaine. Nemôže byť skopírovaný ani prevedený bez tvojho súhlasu.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <h3 className="text-gray-900 mb-4">Akcie</h3>
              <div className="space-y-3">
                <button className="w-full py-3 bg-white border-2 border-gray-300 text-gray-900 rounded-xl hover:bg-gray-50 transition-colors">
                  Pridať do kalendára
                </button>
                <button className="w-full py-3 bg-white border-2 border-gray-300 text-gray-900 rounded-xl hover:bg-gray-50 transition-colors">
                  Zdieľať s priateľom
                </button>
                <button className="w-full py-3 bg-white border-2 border-orange-300 text-orange-700 rounded-xl hover:bg-orange-50 transition-colors">
                  Prepredať lístok
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}