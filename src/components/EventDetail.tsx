import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Users, BadgeCheck, ExternalLink, Shield, Minus, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';


interface TicketType {
  id: number;
  name: string;
  price: number;
  available: number;
}

interface EventData {
  name: string;
  date: string;
  venue: string;
  type: string;
  description: string;
  capacity: string;
  image: string;
  ticketTypes: TicketType[];
}

const eventsData: Record<string, EventData> = {
  '1': {
    name: 'Martin Garrix Live - Bratislava',
    date: '15. december 2024, 20:00',
    venue: 'Zimný štadión Ondreja Nepelu',
    type: 'Koncert',
    description: 'Najväčší EDM koncert roka! Martin Garrix prichádza s úžasnou show plnou hitov ako "Animals", "Scared to be Lonely" a "In the Name of Love". Očakávajte špičkové svetelné efekty a nezabudnuteľnú atmosféru.',
    capacity: '8 000 ľudí • Vek: 16+ • Trvanie: cca 3 hodiny',
    image: 'https://images.unsplash.com/photo-1743203583372-0db67da16883?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBjb25jZXJ0fGVufDF8fHx8MTc2Mzg5Mzc1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ticketTypes: [
      { id: 1, name: 'Standing', price: 45, available: 245 },
      { id: 2, name: 'VIP Sedenie', price: 75, available: 48 },
      { id: 3, name: 'Zlatý kruh', price: 120, available: 12 },
    ],
  },
  '2': {
    name: 'Pohoda Festival 2025',
    date: '10-12. júl 2025',
    venue: 'Letisko Trenčín',
    type: 'Festival',
    description: 'Najväčší slovenský hudobný festival! Pohoda Festival prináša 3 dni plné skvelej hudby, umenia a dobrej atmosféry. Vystúpia desiatky slovenských aj zahraničných interpretov naprieč všetkými žánrami - od rocku, hip-hopu až po elektroniku.',
    capacity: '30 000 ľudí • Vek: 15+ • Trvanie: 3 dni (10-12. júl)',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MXx8fHwxNzYzOTkwODk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ticketTypes: [
      { id: 1, name: '1-dňový lístok', price: 89, available: 1250 },
      { id: 2, name: '3-dňový lístok', price: 189, available: 850 },
      { id: 3, name: 'VIP 3-dňový', price: 299, available: 120 },
    ],
  },
};

export function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const eventData = eventsData[id || '1'] || eventsData['1'];
  const ticketTypes = eventData.ticketTypes;

  const [selectedType, setSelectedType] = useState(ticketTypes[0]);
  const [quantity, setQuantity] = useState(1);

  const total = selectedType.price * quantity;

  const handleCheckout = () => {
    navigate('/kosik', {
      state: {
        event: {
          name: eventData.name,
          date: eventData.date,
          venue: eventData.venue,
        },
        ticketType: selectedType,
        quantity,
        total,
      }
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-12 py-12">
      <Link to="/podujatia" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Späť na podujatia
      </Link>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-12 relative overflow-hidden">
            <ImageWithFallback
              src={eventData.image}
              alt={eventData.name}
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur rounded-full">
              <BadgeCheck className="w-5 h-5 text-blue-600" />
              <span className="text-gray-900">Verified on blockchain</span>
            </div>

            <div className="relative z-10">
              <div className="inline-block px-3 py-1 bg-blue-600 text-white rounded-full text-sm mb-4">
                {eventData.type}
              </div>
              <h1 className="text-gray-900 mb-4">
                {eventData.name}
              </h1>
              <div className="flex items-center gap-6 text-gray-700">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{eventData.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{eventData.venue}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-4">O podujatí</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              {eventData.description}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {eventData.capacity}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-gray-900 mb-6">Typy lístkov</h2>

            <div className="space-y-4">
              {ticketTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type)}
                  className={`w-full p-6 rounded-xl border-2 transition-all text-left ${selectedType.id === type.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-900 mb-1">{type.name}</h3>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{type.available} dostupných</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={selectedType.id === type.id ? 'text-blue-600' : 'text-gray-900'}>
                        {type.price} €
                      </div>
                      <span className="text-gray-500 text-sm">za kus</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-green-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-gray-900 mb-2">Blockchain bezpečnosť</h2>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
                    <BadgeCheck className="w-4 h-4 text-green-700" />
                    <span className="text-green-700">Verified</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between py-3 border-b border-green-200/50">
                <span className="text-gray-700">Smart contract:</span>
                <span className="font-mono text-gray-900">0x1234...ABCD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Blockchain explorer:</span>
                <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                  View on explorer
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Každý lístok je jedinečný token. Podpora: žiadne kopírovanie QR kódov, kontrolovaný prepredaj.
            </p>
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-28 bg-white rounded-2xl p-8 border-2 border-blue-200 shadow-lg">
            <h3 className="text-gray-900 mb-6">Súhrn objednávky</h3>

            <div className="space-y-6 mb-8">
              <div>
                <label className="text-gray-700 mb-2 block">Vybraný typ lístka</label>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-gray-900">{selectedType.name}</div>
                  <div className="text-blue-600">{selectedType.price} € / kus</div>
                </div>
              </div>

              <div>
                <label className="text-gray-700 mb-2 block">Počet lístkov</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Minus className="w-4 h-4 text-gray-700" />
                  </button>
                  <span className="text-gray-900 min-w-[3ch] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Cena lístkov</span>
                  <span className="text-gray-900">{total} €</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Servisný poplatok</span>
                  <span className="text-gray-900">2.50 €</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Gas fee (est.)</span>
                  <span className="text-gray-900">0.80 €</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                  <span className="text-gray-900">Spolu</span>
                  <div className="text-blue-600">{(total + 3.30).toFixed(2)} €</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 text-lg flex items-center justify-center gap-2"
            >
              Ďalší krok: Pokračovať k platbe
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}