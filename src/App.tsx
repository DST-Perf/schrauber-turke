import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VehicleGallery } from './components/VehicleGallery';
import { Om642Guides } from './components/Om642Guides';
import { ExplainerSection } from './components/ExplainerSection';
import { DstPerformance } from './components/DstPerformance';
import { VideosSection } from './components/VideosSection';
import { AboutNoticeSection } from './components/AboutNoticeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CreatorHubModal } from './components/CreatorHubModal';

export default function App() {
  const [creatorOpen, setCreatorOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#creator') {
        setCreatorOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 's') {
        event.preventDefault();
        setCreatorOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleCloseCreator = () => {
    setCreatorOpen(false);
    if (window.location.hash === '#creator') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0B0E12] text-[#F1F5F9]">
      <Header />
      <main>
        <Hero />
        <VehicleGallery />
        <Om642Guides />
        <ExplainerSection />
        <DstPerformance />
        <VideosSection />
        <AboutNoticeSection />
        <ContactSection />
      </main>
      <Footer onOpenCreator={() => setCreatorOpen(true)} />
      {creatorOpen && <CreatorHubModal onClose={handleCloseCreator} />}
    </div>
  );
}
