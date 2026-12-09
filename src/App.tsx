import { useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MediaLabSection } from './components/MediaLabSection';
import { MultiSourceStudio } from './components/MultiSourceStudio';
import { Navbar } from './components/Navbar';
import { ReleaseLedger } from './components/ReleaseLedger';
import { ResilienceBento } from './components/ResilienceBento';
import { useScrollChoreography } from './hooks/useScrollChoreography';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { toggleTheme } = useTheme();
  const [downloadOpen, setDownloadOpen] = useState(false);

  useScrollChoreography();

  return (
    <>
      <AmbientBackdrop />
      <Navbar onToggleTheme={toggleTheme} onOpenDownload={() => setDownloadOpen(true)} />
      <main id="top">
        <HeroSection onOpenDownload={() => setDownloadOpen(true)} />
        <MultiSourceStudio />
        <MediaLabSection />
        <ResilienceBento />
        <ReleaseLedger onOpenDownload={() => setDownloadOpen(true)} />
      </main>
      <Footer />
      <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </>
  );
}

export default App;
