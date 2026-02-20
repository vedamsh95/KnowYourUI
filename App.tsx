import React, { useState, useEffect } from 'react';
import { Controls } from './components/Controls';
import { Header } from './components/Header';
import { UnifiedPreview } from './components/UnifiedPreview';
import { ComponentPage } from './components/ComponentPage';
import { ExportModal } from './components/ExportModal';
import { AnatomyOverlay } from './components/AnatomyOverlay';
import { TextureConfig, Tier, SavedTheme } from './types';
import { DEFAULT_CONFIG } from './constants';
import { ArrowLeft } from 'lucide-react';
import { TemplateLandingPage } from './components/templates/TemplateLandingPage';
import { DesignLabLayout } from './components/layouts/DesignLabLayout';
import { DesignLabSidebar } from './components/layouts/DesignLabSidebar';
import { DesignLabHome } from './components/preview/DesignLabHome';

const App: React.FC = () => {
  const [config, setConfig] = useState<TextureConfig>(DEFAULT_CONFIG);
  const [currentView, setCurrentView] = useState<string>('home');

  // Controls & Drawer State
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [isInspectorMode, setIsInspectorMode] = useState(false);
  const [isAnatomyMode, setIsAnatomyMode] = useState(false);
  const [savedThemes, setSavedThemes] = useState<SavedTheme[]>([]);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Navigation State
  const [activeTier, setActiveTier] = useState<Tier>('basic');

  // Handle ESC to close drawer
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsControlsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleNavigate = (id: string) => {
    setCurrentView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  return (
    <DesignLabLayout
      config={config}
      currentView={currentView}
      onBack={handleBackToHome}
      sidebar={
        <DesignLabSidebar
          currentView={currentView}
          onNavigate={handleNavigate}
        />
      }
      propertiesPanel={
        <Controls
          config={config}
          setConfig={setConfig}
          isInspectorMode={isInspectorMode}
          setIsInspectorMode={setIsInspectorMode}
          isAnatomyMode={isAnatomyMode}
          setIsAnatomyMode={setIsAnatomyMode}
          savedThemes={savedThemes}
          setSavedThemes={setSavedThemes}
          onOpenExport={() => setIsExportOpen(true)}
          variant="panel"
          currentView={currentView}
        />
      }
    >
      {/* Anatomy Overlay */}
      <AnatomyOverlay
        isActive={isAnatomyMode}
        onClose={() => setIsAnatomyMode(false)}
      />


      {/* View Router */}
      {currentView === 'home' ? (
        <DesignLabHome
          config={config}
          onNavigate={handleNavigate}
        />
      ) : currentView === 'template' ? (
        <TemplateLandingPage config={config} setConfig={setConfig} />
      ) : (
        <ComponentPage
          id={currentView}
          config={config}
          isInspectorMode={isInspectorMode}
          onBack={handleBackToHome}
        />
      )}

      {/* Export Modal */}
      {isExportOpen && (
        <ExportModal config={config} onClose={() => setIsExportOpen(false)} />
      )}
    </DesignLabLayout>
  );
};

export default App;
