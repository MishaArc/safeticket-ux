import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin, Filter, BadgeCheck } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const events = [
  {
    id: 1,
    name: 'Martin Garrix Live - Bratislava',
    date: '15. december 2024, 20:00',
    venue: 'Zimný štadión Ondreja Nepelu',
    city: 'Bratislava',
    type: 'Koncert',
    description: 'Najväčší EDM koncert roka',
    priceFrom: '45',
    image: 'https://images.unsplash.com/photo-1743203583372-0db67da16883?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBjb25jZXJ0fGVufDF8fHx8MTc2Mzg5Mzc1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    name: 'Pohoda Festival 2025',
    date: '10-12. júl 2025',
    venue: 'Letisko Trenčín',
    city: 'Trenčín',
    type: 'Festival',
    description: 'Najväčší slovenský hudobný festival',
    priceFrom: '89',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MXx8fHwxNzYzOTkwODk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    name: 'HC Slovan vs Sparta Praha',
    date: '20. december 2024, 18:00',
    venue: 'Zimný štadión Ondreja Nepelu',
    city: 'Bratislava',
    type: 'Šport',
    description: 'Hokejový zápas extraligy',
    priceFrom: '15',
    image: 'https://images.unsplash.com/photo-1561917488-91aa9bc0a3a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2NrZXklMjBnYW1lJTIwYXJlbmF8ZW58MXx8fHwxNzY0MDA1NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    name: 'Strapo - Košice Tour',
    date: '28. december 2024, 19:30',
    venue: 'Steel Aréna',
    city: 'Košice',
    type: 'Koncert',
    description: 'Hip-hop koncert slovenskej legendy',
    priceFrom: '28',
    image: 'https://images.unsplash.com/photo-1682534434080-404a5edda2f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBjb25jZXJ0fGVufDF8fHx8MTc2Mzk4NDQzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    name: 'Divadlo ASTORKA: Amadeus',
    date: '5. január 2025, 19:00',
    venue: 'Divadlo Astorka Korzo \'90',
    city: 'Bratislava',
    type: 'Divadlo',
    description: 'Klasická divadelná hra',
    priceFrom: '22',
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzYzOTA4OTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    name: 'Ben Cristovao - Žilina',
    date: '18. január 2025, 20:00',
    venue: 'Mestská športová hala',
    city: 'Žilina',
    type: 'Koncert',
    description: 'Veľký koncertný tour',
    priceFrom: '32',
    image: 'https://images.unsplash.com/photo-1690013429722-87852aae164b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzYzOTkwMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export function EventsList() {
  return (
    <div className="max-w-[1440px] mx-auto px-12 py-12">
      <div className="mb-10">
        <h1 className="text-gray-900 mb-8">Podujatia</h1>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Hľadať podujatie, miesto, interpreta…"
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700">Filtre</span>
          </button>

          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Tento týždeň
          </button>

          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Bratislava
          </button>

          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Koncert
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {events.map((event) => (
          <Link
            key={event.id}
            to={`/podujatie/${event.id}`}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-blue-200 transition-all transform hover:scale-[1.02]"
          >
            <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
              <ImageWithFallback
                src={event.image}
                alt={event.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur rounded-full">
                <BadgeCheck className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-900">Verified on blockchain</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-white mb-2 group-hover:text-blue-200 transition-colors">
                  {event.name}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{event.date}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{event.venue}</span>
              </div>

              <p className="text-gray-600">
                {event.description}
              </p>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-gray-500 text-sm">Cena od</span>
                  <div className="text-blue-600">{event.priceFrom} €</div>
                </div>
                <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
                  Zobraziť detail →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}