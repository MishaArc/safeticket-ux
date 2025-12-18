import { User, Mail, Phone, MapPin, Calendar, Shield, Bell, CreditCard, LogOut, Edit2 } from 'lucide-react';

export function Profile() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-gray-900 mb-8 md:mb-10 text-2xl md:text-3xl font-bold">Profil</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8 order-2 lg:order-1">
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-gray-900 text-xl font-bold">Osobné údaje</h2>
              <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium">
                <Edit2 className="w-4 h-4" />
                Upraviť
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">Meno</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900 font-medium border border-gray-100">
                  Ján
                </div>
              </div>

              <div>
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">Priezvisko</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900 font-medium border border-gray-100">
                  Novák
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">E-mail</label>
                <div className="flex flex-wrap items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg border border-gray-100">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-900 font-medium break-all">jan.novak@email.sk</span>
                  <span className="ml-auto px-2 py-1 bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide rounded-full">
                    Overený
                  </span>
                </div>
              </div>

              <div>
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">Telefón</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg border border-gray-100">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-900 font-medium">+421 905 123 456</span>
                </div>
              </div>

              <div>
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">Dátum narodenia</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg border border-gray-100">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-900 font-medium">15. 3. 1995</span>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-gray-600 text-sm font-medium mb-1.5 block">Adresa</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg border border-gray-100">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-900 font-medium">Hlavná 123, 811 01 Bratislava, Slovensko</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-6 text-xl font-bold">Nastavenia účtu</h2>

            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Bell className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-gray-900 font-semibold">Notifikácie</div>
                    <div className="text-gray-600 text-sm">Nastavenia upozornení a e-mailov</div>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button className="w-full flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-gray-900 font-semibold">Bezpečnosť</div>
                    <div className="text-gray-600 text-sm">Heslo a dvojfaktorová autentifikácia</div>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button className="w-full flex items-center justify-between p-4 md:p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-gray-900 font-semibold">Platobné metódy</div>
                    <div className="text-gray-600 text-sm">Správa kariet a peňaženiek</div>
                  </div>
                </div>
                <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          <div className="bg-red-50 rounded-2xl p-6 md:p-8 border border-red-200">
            <h3 className="text-red-900 mb-4 font-bold text-lg">Nebezpečná zóna</h3>
            <p className="text-red-700 mb-6 font-medium">
              Po vymazaní účtu stratíš prístup ku všetkým svojim lístkom a údajom.
              Táto akcia je nevratná.
            </p>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-semibold">
              <LogOut className="w-4 h-4" />
              Vymazať účet
            </button>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6 order-1 lg:order-2">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center shadow-xl">
            <div className="w-24 h-24 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/20">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-white mb-1 text-xl font-bold">Ján Novák</h3>
            <p className="text-blue-100 text-sm mb-6 font-medium">jan.novak@email.sk</p>

            <div className="pt-6 border-t border-white/20">
              <div className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-1">Člen od</div>
              <div className="text-white font-semibold">Január 2024</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-gray-900 mb-4 font-bold">Štatistiky</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Celkovo lístkov</span>
                <span className="text-gray-900 font-bold">12</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Aktívne lístky</span>
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Použité lístky</span>
                <span className="text-gray-900 font-bold">9</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-600 font-medium">Celkovo minuto</span>
                <span className="text-gray-900 font-bold">485.60 €</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-green-900 mb-1 font-bold">Overený účet</h4>
                <p className="text-green-700 text-sm font-medium leading-relaxed">
                  Tvoj účet je plne overený a môžeš využívať všetky funkcie.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-800 text-sm font-medium">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                E-mail overený
              </div>
              <div className="flex items-center gap-2 text-green-800 text-sm font-medium">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                Telefón overený
              </div>
              <div className="flex items-center gap-2 text-green-800 text-sm font-medium">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                Blockchain peňaženka pripojená
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
