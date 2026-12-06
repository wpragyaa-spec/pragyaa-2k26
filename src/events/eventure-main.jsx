import { createRoot } from 'react-dom/client';
import '../team/team.css';
import './events.css';
import EventPage from './EventPage.jsx';
import { EVENTURE_CATEGORIES } from './eventUtils';

// eVenture page (eventure.html): the same layout as events.html, with the E-Venture events.
createRoot(document.getElementById('events-root')).render(
  <EventPage
    title="eVenture"
    subtitle="The entrepreneurship track of PRAGYAA 2027: showcase your startup, pitch your idea to the judges, play the IPL Auction and hear from founders on the Entrepreneurial Podcast."
    categories={EVENTURE_CATEGORIES}
  />,
);
