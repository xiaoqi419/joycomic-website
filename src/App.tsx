import { useState } from 'react';
import { CapabilitiesStrip } from './components/CapabilitiesStrip';
import { CinemaExperienceSection } from './components/CinemaExperienceSection';
import { DownloadModal, type PlatformTab } from './components/DownloadModal';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SourceIndexSection } from './components/SourceIndexSection';
import { useScrollChoreography } from './hooks/useScrollChoreography';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { toggleTheme } = useTheme();
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [modalPlatform, setModalPlatform] = useState<PlatformTab | undefined>(undefined);

  useScrollChoreography();

  const openModal = (platform?: PlatformTab) => {
    setModalPlatform(platform);
    setDownloadOpen(true);
  };

  return (
    <>
      <div className="scroll-progress" id="scroll-progress" aria-hidden="true" />
      <Navbar
        onToggleTheme={toggleTheme}
        onOpenDownload={() => openModal()}
      />
      <main id="top">
        <HeroSection onOpenDownload={() => openModal()} />
        <SourceIndexSection />
        <CinemaExperienceSection />
        <CapabilitiesStrip />
        <DownloadSection onOpenModal={(p) => openModal(p)} />
      </main>
      <Footer onOpenDownload={() => openModal()} />
      <DownloadModal
        open={downloadOpen}
        initialPlatform={modalPlatform}
        onClose={() => setDownloadOpen(false)}
      />
    </>
  );
}

export default App;
