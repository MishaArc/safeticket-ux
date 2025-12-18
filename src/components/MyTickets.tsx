import { Link } from 'react-router-dom';
import { Calendar, MapPin, BadgeCheck, Eye } from 'lucide-react';

const tickets = [
  {
    id: '123456',
    eventName: 'Martin Garrix Live - Bratislava',
    date: '15. december 2024, 20:00',
    venue: 'Zimný štadión Ondreja Nepelu',
    ticketType: 'Standing',
    status: 'Aktívny',
    statusColor: 'green',
  },
  {
    id: '123455',
    eventName: 'Pohoda Festival 2025',
    date: '10-12. júl 2025',
    venue: 'Letisko Trenčín',
    ticketType: 'VIP 3-dňový',
    status: 'Aktívny',
    statusColor: 'green',
  },
  {
    id: '123450',
    eventName: 'Strapo - Košice Tour',
    date: '28. december 2024, 19:30',
    venue: 'Steel Aréna',
    ticketType: 'Standing',
    status: 'Aktívny',
    statusColor: 'green',
  },
  {
    id: '123445',
    eventName: 'Elán - Unplugged',
    date: '5. september 2024, 20:00',
    venue: 'Incheba Expo Bratislava',
    ticketType: 'VIP Sedenie',
    status: 'Použitý',
    statusColor: 'gray',
  },
];

export function MyTickets() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8 md:mb-10">
        <h1 className="text-gray-900 mb-6 text-2xl md:text-3xl font-bold">Moje lístky</h1>

        <div className="flex items-center gap-3 border-b border-gray-200 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <button className="px-6 py-3 text-blue-600 border-b-2 border-blue-600 whitespace-nowrap font-medium">
            Aktívne
          </button>
          <button className="px-6 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent whitespace-nowrap font-medium transition-colors">
            Minulé
          </button>
          <button className="px-6 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent whitespace-nowrap font-medium transition-colors">
            Na predaj
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-white rounded-2xl p-5 md:p-6 border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-y-4 gap-x-6 items-start md:items-center">
                <div className="sm:col-span-2 md:col-span-5">
                  <h3 className="text-gray-900 mb-2 text-lg font-bold">{ticket.eventName}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm font-medium">{ticket.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">{ticket.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1 md:hidden">Typ lístka</div>
                  <div className="text-gray-900 font-medium bg-gray-50 px-3 py-1.5 rounded-lg inline-block md:bg-transparent md:px-0 md:py-0">
                    {ticket.ticketType}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1 md:hidden">Stav</div>
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-semibold ${ticket.statusColor === 'green'
                    ? 'bg-green-100/60 text-green-700 border border-green-200'
                    : 'bg-gray-100 text-gray-700 border border-gray-200'
                    }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${ticket.statusColor === 'green' ? 'bg-green-600' : 'bg-gray-500'}`}></div>
                    {ticket.status}
                  </div>
                </div>

                <div className="md:col-span-3">
                  <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1 md:hidden">Blockchain</div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-600 text-sm font-medium">On-chain</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto pt-4 md:pt-0 border-t md:border-0 border-gray-100 mt-0 md:mt-0 flex-shrink-0">
                <Link
                  to={`/listok/${ticket.id}`}
                  className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium w-full md:w-auto shadow-sm shadow-blue-200"
                >
                  <Eye className="w-4 h-4" />
                  Detail
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {tickets.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-gray-900 mb-3 text-xl font-bold">Žiadne aktívne lístky</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Zatiaľ nemáš žiadne lístky. Objavuj podujatia a kúp si svoje prvé lístky.
          </p>
          <Link
            to="/podujatia"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
          >
            Nájsť podujatie
          </Link>
        </div>
      )}
    </div>
  );
}