import React from 'react';
import { TextureConfig, Tier } from '../types';
import { NeoNav, NeoButton, NeoCard } from './NeoComponents';
import { ArrowRight, Star, Heart, Zap, Layers, MousePointer2, Info, ChevronRight } from 'lucide-react';
import { ComponentWrapper } from './ComponentWrapper';
import {
  NAV_HANDOFF,
  STICKER_HANDOFF,
  BUTTON_HANDOFF,
  INTERACTIVE_CARD_HANDOFF,
  FEATURE_CARD_HANDOFF
} from '../data/handoff';

interface PreviewAreaProps {
  config: TextureConfig;
  isInspectorMode: boolean;
  activeTier?: Tier;
  onTierChange?: (tier: Tier) => void;
  onNavigate: (id: string) => void;
}

export const PreviewArea: React.FC<PreviewAreaProps> = ({ config, isInspectorMode, activeTier, onTierChange, onNavigate }) => {

  const getTextureClass = () => {
    switch (config.textureType) {
      case 'noise': return 'bg-noise mix-blend-multiply opacity-40';
      case 'dots': return 'bg-dots opacity-30';
      case 'grid': return 'bg-grid opacity-30';
      case 'diagonal': return 'bg-diagonal opacity-60';
      default: return 'hidden';
    }
  };

  const quickAccessItems = [
    { id: 'tabs', label: 'Tabs' },
    { id: 'breadcrumbs', label: 'Breadcrumbs' },
    { id: 'pagination', label: 'Pagination' },
    { id: 'steppers', label: 'Steppers' },
    { id: 'badges', label: 'Badges' },
    { id: 'tooltips', label: 'Tooltips' },
    { id: 'accordions', label: 'Accordions' },
    { id: 'progress', label: 'Progress Bars' },
    { id: 'skeletons', label: 'Skeletons' },
    { id: 'file-upload', label: 'File Upload' },
    { id: 'sliders', label: 'Range Sliders' }
  ];

  return (
    <div
      className="relative w-full h-full overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: config.colors.background,
        color: config.colors.text,
        fontFamily: config.fontFamily
      }}
    >
      <div className={`absolute inset-0 pointer-events-none z-0 ${getTextureClass()}`} />

      {/* Nav */}
      <ComponentWrapper id="nav-main" isEnabled={isInspectorMode} config={config} label="Navigation Bar" type="box" handoff={NAV_HANDOFF}>
        <NeoNav id="nav-main" config={config} activeTier={activeTier} onTierChange={onTierChange} />
      </ComponentWrapper>

      {/* Main Content */}
      <div className="w-full h-full overflow-y-auto overflow-x-hidden relative z-10">
        <div className="pt-32 px-6 lg:px-12 pb-20 max-w-7xl mx-auto">

          {/* Hero Section */}
          <section className="mb-24 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <ComponentWrapper id="sticker-hero" isEnabled={isInspectorMode} config={config} label="Sticker Badge" type="box" handoff={STICKER_HANDOFF}>
                <div
                  className="inline-block px-4 py-1 font-bold border-2 transform -rotate-2"
                  style={{
                    backgroundColor: config.colors.secondary,
                    borderColor: config.colors.text,
                    boxShadow: `${config.shadowOffset / 2}px ${config.shadowOffset / 2}px 0px ${config.colors.shadow}`
                  }}
                >
                  THE ESSENTIALS LAB
                </div>
              </ComponentWrapper>

              <h1 className="text-6xl lg:text-8xl font-black leading-[0.9] tracking-tight">
                MAKE IT<br />
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    WebkitTextStroke: `2px ${config.colors.text}`,
                    backgroundImage: `linear-gradient(to right, ${config.colors.primary}, ${config.colors.secondary})`
                  }}
                >
                  INTERACTIVE.
                </span>
              </h1>

              <p className="text-xl font-medium max-w-lg leading-relaxed opacity-90">
                Click any component below to enter its specific blueprint lab and view implementation details.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <ComponentWrapper id="btn-hero-primary" isEnabled={isInspectorMode} config={config} label="Primary Button" type="box" handoff={BUTTON_HANDOFF}>
                  <NeoButton id="btn-hero-primary" config={config} variant="primary" onClick={() => onNavigate('inputs')}>
                    Input Fields
                  </NeoButton>
                </ComponentWrapper>

                <ComponentWrapper id="btn-hero-secondary" isEnabled={isInspectorMode} config={config} label="Secondary Button" type="box" handoff={BUTTON_HANDOFF}>
                  <NeoButton id="btn-hero-secondary" config={config} variant="surface" onClick={() => onNavigate('data-tables')}>
                    Data Tables
                  </NeoButton>
                </ComponentWrapper>
              </div>
            </div>

            {/* Interactive Element Demo */}
            <div className="flex-1 w-full flex justify-center">
              <ComponentWrapper id="card-interactive" isEnabled={isInspectorMode} config={config} label="Interactive Animation Card" type="box" handoff={INTERACTIVE_CARD_HANDOFF} className="w-full max-w-md aspect-square">
                <NeoCard id="card-interactive" config={config} className="w-full h-full flex flex-col items-center justify-center gap-6" onClick={() => onNavigate('inputs')}>
                  <div className="w-24 h-24 rounded-full border-4 flex items-center justify-center animate-bounce"
                    style={{
                      borderColor: config.colors.text,
                      backgroundColor: config.colors.secondary,
                      boxShadow: `${config.shadowOffset}px ${config.shadowOffset}px 0px ${config.colors.shadow}`
                    }}
                  >
                    <MousePointer2 className="w-10 h-10" />
                  </div>
                  <div className="w-full space-y-4 px-8 text-center">
                    <h3 className="font-bold text-xl uppercase">The Input Lab</h3>
                    <p className="opacity-60 text-sm">Explore floating labels, validation states, and complex form layouts.</p>
                  </div>
                </NeoCard>
              </ComponentWrapper>
            </div>
          </section>

          {/* Feature Grid (Navigation Portals) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <ComponentWrapper id="card-feat-modular" isEnabled={isInspectorMode} config={config} label="Feature Card (Sec)" type="box" handoff={FEATURE_CARD_HANDOFF} className="h-full">
              <NeoCard id="card-feat-modular" config={config} variant="secondary" onClick={() => onNavigate('sidebar')} className="cursor-pointer hover:-translate-y-2 transition-transform h-full">
                <Layers className="w-10 h-10 mb-4" />
                <h3 className="text-2xl font-black mb-2 uppercase">Modular</h3>
                <p className="font-medium opacity-80 text-sm">Navigation components like Sidebars and Drawers.</p>
              </NeoCard>
            </ComponentWrapper>

            <ComponentWrapper id="card-feat-fast" isEnabled={isInspectorMode} config={config} label="Feature Card (Pri)" type="box" handoff={FEATURE_CARD_HANDOFF} className="h-full">
              <NeoCard id="card-feat-fast" config={config} variant="primary" onClick={() => onNavigate('toasts')} className="cursor-pointer hover:-translate-y-2 transition-transform h-full">
                <Zap className="w-10 h-10 mb-4" />
                <h3 className="text-2xl font-black mb-2 uppercase">Fast</h3>
                <p className="font-medium opacity-80 text-sm">Feedback systems including Toasts and Alerts.</p>
              </NeoCard>
            </ComponentWrapper>

            <ComponentWrapper id="card-feat-lovely" isEnabled={isInspectorMode} config={config} label="Feature Card (Surface)" type="box" handoff={FEATURE_CARD_HANDOFF} className="h-full">
              <NeoCard id="card-feat-lovely" config={config} variant="surface" onClick={() => onNavigate('command')} className="cursor-pointer hover:-translate-y-2 transition-transform h-full">
                <Heart className="w-10 h-10 mb-4 text-red-500 fill-current" />
                <h3 className="text-2xl font-black mb-2 uppercase">Lovely</h3>
                <p className="font-medium opacity-80 text-sm">Advanced patterns like the Command Palette.</p>
              </NeoCard>
            </ComponentWrapper>
          </section>

          {/* Quick Access Footer */}
          <section>
            <h2 className="text-2xl font-black uppercase mb-8 border-b-2 border-current pb-2">Quick Access Lab</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickAccessItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="text-left p-4 border border-current hover:bg-black hover:text-white transition-colors group flex items-center justify-between"
                >
                  <span className="font-bold text-sm uppercase">{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
