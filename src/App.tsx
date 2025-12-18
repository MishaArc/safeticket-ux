import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { EventsList } from './components/EventsList';
import { EventDetail } from './components/EventDetail';
import { Checkout } from './components/Checkout';
import { OrderConfirmation } from './components/OrderConfirmation';
import { MyTickets } from './components/MyTickets';
import { TicketDetail } from './components/TicketDetail';
import { Wallet } from './components/Wallet';
import { Profile } from './components/Profile';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/podujatia" element={<EventsList />} />
          <Route path="/podujatie/:id" element={<EventDetail />} />
          <Route path="/kosik" element={<Checkout />} />
          <Route path="/potvrdenie" element={<OrderConfirmation />} />
          <Route path="/moje-listky" element={<MyTickets />} />
          <Route path="/listok/:id" element={<TicketDetail />} />
          <Route path="/penazenka" element={<Wallet />} />
          <Route path="/profil" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}