import { Link } from 'react-router-dom';
import { ArrowRight, Shield, RefreshCw, CheckCircle2 } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
        <div className="text-center space-y-4 md:space-y-6">
          <h1 className="text-gray-900 text-3xl md:text-4xl font-bold tracking-tight">
            Vitajte v SafeTicket
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            Bezpečné blockchain vstupenky bez podvodov a nekontrolovaného prepredaja.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl md:rounded-3xl p-8 md:p-16 text-white text-center shadow-lg md:shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-blue-500/20 rounded-full -mr-16 -mt-16 md:-mr-32 md:-mt-32" />
          <div className="absolute bottom-0 left-0 w-24 h-24 md:w-48 md:h-48 bg-blue-800/20 rounded-full -ml-12 -mb-12 md:-ml-24 md:-mb-24" />

          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 md:px-5 md:py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs md:text-sm mb-4 md:mb-6 font-medium">
              🎫 Začni tu svoj nákup
            </div>
            <h2 className="text-white mb-4 md:mb-6 text-3xl md:text-4xl font-bold">
              Nájdi svoje podujatie
            </h2>
            <p className="text-blue-100 mb-8 md:mb-10 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Prehliadaj dostupné podujatia a kúp si overený blockchain lístok bez rizika podvodu
            </p>
            <Link
              to="/podujatia"
              className="inline-flex items-center gap-2 md:gap-3 px-8 py-4 md:px-12 md:py-6 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl md:transform md:hover:scale-105 text-lg md:text-xl font-semibold"
            >
              Nájsť podujatie
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200">
          <h3 className="text-gray-900 mb-6 md:mb-8 text-2xl font-bold">
            Ako to funguje?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div>
                <h4 className="text-gray-900 mb-2 font-semibold">Jedinečný token</h4>
                <p className="text-gray-600 leading-relaxed">
                  Každý lístok je jedinečný token na blockchaine.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <RefreshCw className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div>
                <h4 className="text-gray-900 mb-2 font-semibold">Kontrolovaný prepredaj</h4>
                <p className="text-gray-600 leading-relaxed">
                  Prepredaj je kontrolovaný – žiadne scalpingové ceny.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div>
                <h4 className="text-gray-900 mb-2 font-semibold">Overenie pri vstupe</h4>
                <p className="text-gray-600 leading-relaxed">
                  Pri vstupe overíme vlastníctvo a platnosť lístka.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 text-center shadow-sm">
            <div className="text-blue-600 mb-2 text-2xl md:text-3xl font-bold">12,500+</div>
            <p className="text-gray-600 font-medium">Vydaných lístkov</p>
          </div>
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 text-center shadow-sm">
            <div className="text-blue-600 mb-2 text-2xl md:text-3xl font-bold">0</div>
            <p className="text-gray-600 font-medium">Falošných lístkov</p>
          </div>
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 text-center shadow-sm">
            <div className="text-blue-600 mb-2 text-2xl md:text-3xl font-bold">150+</div>
            <p className="text-gray-600 font-medium">Overených podujatí</p>
          </div>
        </div>
      </div>
    </div>
  );
}