import { Outlet, useLocation } from 'react-router-dom';
import { useScrollEffects } from '../../hooks/useScrollEffects';
import { EventLightboxProvider } from '../events/EventLightbox';
import Footer from './Footer';
import Header from './Header';
import NewsTicker from './NewsTicker';
import ScrollManager from './ScrollManager';
import TopBar from './TopBar';

export default function Layout() {
  const { pathname } = useLocation();
  useScrollEffects(pathname);

  return (
    <EventLightboxProvider>
      <ScrollManager />
      <div className="scroll-progress" aria-hidden="true" />
      <TopBar />
      <Header />
      <NewsTicker />
      <main>
        <Outlet />
      </main>
      <Footer />
    </EventLightboxProvider>
  );
}
