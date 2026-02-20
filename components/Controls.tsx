import React, { useState } from 'react';
import { TextureConfig, SavedTheme } from '../types';
import { SYSTEM_PRESETS, DEFAULT_CONFIG } from '../constants';
import { RotateCcw, Download, Box, ChevronUp, ChevronDown, Edit3, Eye, MousePointer2 } from 'lucide-react';
import { useDesign } from '../context/DesignContext';

import { ThemeManager } from './controls/ThemeManager';
import { ColorControls } from './controls/ColorControls';
import { TypographyControls } from './controls/TypographyControls';
import { LayoutControls } from './controls/LayoutControls';
import { EffectControls } from './controls/EffectControls';
import { ComponentControls } from './controls/ComponentControls';
import { ModularControlPanel } from './controls/ModularControlPanel';
import { AestheticControls } from './controls/AestheticControls';
import { MotionControls } from './controls/MotionControls';
import { PhysicsControls } from './controls/PhysicsControls';
import { ScanSearch, Ruler } from 'lucide-react';

function AccordionItem({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    {icon}
                    {title}
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {isOpen && <div className="p-4 pt-0 select-none animate-in fade-in slide-in-from-top-1 duration-200">{children}</div>}
        </div>
    );
}

interface ControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
    // History Props
    undo?: () => void;
    redo?: () => void;
    canUndo?: boolean;
    canRedo?: boolean;

    isInspectorMode: boolean; // Keeping for compatibility, but synced with DesignContext
    setIsInspectorMode: (val: boolean) => void;
    isAnatomyMode: boolean;
    setIsAnatomyMode: (val: boolean) => void;
    savedThemes: SavedTheme[];
    setSavedThemes: React.Dispatch<React.SetStateAction<SavedTheme[]>>;
    onOpenExport: () => void;
    variant?: 'drawer' | 'panel';
    currentView?: string; // NEW: Context Awareness
}

export const Controls: React.FC<ControlsProps> = ({
    config,
    setConfig,
    undo,
    redo,
    canUndo,
    canRedo,
    isInspectorMode,
    setIsInspectorMode,
    isAnatomyMode,
    setIsAnatomyMode,
    savedThemes,
    setSavedThemes,
    onOpenExport,
    variant = 'drawer',
    currentView = 'home'
}) => {

    // Panel Wrapper Styling
    const wrapperClass = variant === 'drawer'
        ? "h-full flex flex-col bg-black/95 text-white"
        : "h-full flex flex-col bg-transparent text-white"; // Transparent for embedding
    const { mode, setMode, selectedId } = useDesign();
    const [activeTab, setActiveTab] = useState<'global' | 'component' | 'interaction'>('global');

    // Auto-switch tabs based on mode, view, or component selection
    React.useEffect(() => {
        if (mode === 'design' && selectedId) {
            // A component was just clicked in design mode — jump to component tab
            setActiveTab('component');
        } else if (mode === 'design') {
            setActiveTab('component');
        } else if (currentView !== 'home' && currentView !== 'template') {
            setActiveTab('component');
        } else {
            setActiveTab('global');
        }
    }, [mode, currentView, selectedId]);

    const updateConfig = (key: keyof TextureConfig, value: any) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const applyPreset = (presetName: string) => {
        const preset = SYSTEM_PRESETS[presetName];
        if (preset) {
            setConfig(prev => ({ ...prev, ...preset }));
        }
    };

    return (
        <div className={wrapperClass}>
            {/* Header only for drawer mode */}
            {variant === 'drawer' && (
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
                    <h2 className="font-bold text-lg tracking-wider flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neo-pink animate-pulse" />
                        VIBE CONTROLS
                    </h2>
                    <div className="text-xs font-mono opacity-50">v2.5.0</div>
                </div>
            )}

            {/* Header Controls (always visible, but styled differently for drawer vs panel) */}
            <div className={`p-4 flex items-center justify-between shrink-0 ${variant === 'drawer' ? 'border-b-2 border-neo-dark' : 'border-b border-white/10'}`}>
                {variant === 'panel' && <h2 className="text-xl font-black uppercase tracking-wider">Controls</h2>}
                <div className="flex gap-2">
                    {/* Undo / Redo Group */}
                    {(undo && redo) && (
                        <div className="flex mr-2 bg-neo-dark border border-neo-cyan/30 rounded-lg overflow-hidden">
                            <button
                                onClick={undo}
                                disabled={!canUndo}
                                className={`p-2 transition-colors ${canUndo ? 'hover:bg-neo-cyan hover:text-neo-dark text-neo-cyan' : 'opacity-30 cursor-not-allowed text-gray-400'}`}
                                title="Undo (Ctrl+Z)"
                            >
                                <RotateCcw className="w-5 h-5 -scale-x-100" />
                            </button>
                            <div className="w-[1px] bg-neo-cyan/30"></div>
                            <button
                                onClick={redo}
                                disabled={!canRedo}
                                className={`p-2 transition-colors ${canRedo ? 'hover:bg-neo-cyan hover:text-neo-dark text-neo-cyan' : 'opacity-30 cursor-not-allowed text-gray-400'}`}
                                title="Redo (Ctrl+Y)"
                            >
                                <RotateCcw className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    <button
                        onClick={onOpenExport}
                        className="p-2 bg-neo-pink text-white hover:bg-white hover:text-neo-pink rounded-lg transition-colors"
                        title="Export Code"
                    >
                        <Download className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setConfig(DEFAULT_CONFIG)}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        title="Reset to Default"
                    >
                        <RotateCcw className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Scope Tabs */}
            <div className="flex bg-black/20 border-b border-white/10 shrink-0">
                <button
                    onClick={() => setActiveTab('global')}
                    className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'global' ? 'text-white bg-white/5' : 'text-white/30 bg-transparent hover:bg-white/5'}`}
                >
                    Global
                    {activeTab === 'global' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-neo-cyan shadow-[0_0_8px_cyan]" />}
                </button>
                <button
                    onClick={() => setActiveTab('component')}
                    className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'component' ? 'text-white bg-white/5' : 'text-white/30 bg-transparent hover:bg-white/5'}`}
                >
                    {currentView !== 'home' ? (currentView.charAt(0).toUpperCase() + currentView.slice(1)) : 'Component'}
                    {activeTab === 'component' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-neo-pink shadow-[0_0_8px_pink]" />}
                </button>
                <button
                    onClick={() => setActiveTab('interaction')}
                    className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'interaction' ? 'text-white bg-white/5' : 'text-white/30 bg-transparent hover:bg-white/5'}`}
                >
                    Physics
                    {activeTab === 'interaction' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-purple-500 shadow-[0_0_8px_purple]" />}
                </button>
            </div>

            {/* Scrollable Controls */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">

                {activeTab === 'global' && (
                    <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                        {/* 1. Design System Presets */}
                        <AccordionItem title="System" icon={<Box className="w-4 h-4" />}>
                            <div className="grid grid-cols-2 gap-2">
                                {Object.keys(SYSTEM_PRESETS).map(preset => (
                                    <button
                                        key={preset}
                                        onClick={() => applyPreset(preset)}
                                        className={`
                                        p-2 text-left font-bold uppercase border transition-all text-[10px] truncate
                                        ${config.designSystem === preset
                                                ? 'bg-white/10 text-white border-white/50 shadow-[0_0_10px_rgba(255,255,255,0.1)]'
                                                : 'bg-transparent text-white/60 border-white/10 hover:border-white/30 hover:text-white hover:bg-white/5'
                                            }
                                    `}
                                    >
                                        {preset}
                                    </button>
                                ))}
                            </div>
                        </AccordionItem>

                        {/* Tech Stack Toggle (Global) */}
                        <div className="bg-transparent p-4 border-b border-white/10 flex gap-2">
                            <button
                                onClick={() => updateConfig('techStack', 'tailwind')}
                                className={`flex-1 py-1.5 px-2 text-[10px] font-bold uppercase rounded flex items-center justify-center gap-2 transition-all ${config.techStack === 'tailwind' ? 'bg-neo-pink text-white shadow-sm' : 'bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10'}`}
                            >
                                Tailwind
                            </button>
                            <button
                                onClick={() => updateConfig('techStack', 'mui')}
                                className={`flex-1 py-1.5 px-2 text-[10px] font-bold uppercase rounded flex items-center justify-center gap-2 transition-all ${config.techStack === 'mui' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10'}`}
                            >
                                MUI
                            </button>
                        </div>

                        {/* 2. Palette & Accessibility */}
                        <ColorControls config={config} setConfig={setConfig} />

                        {/* 3. Theme Manager */}
                        <ThemeManager
                            config={config}
                            setConfig={setConfig}
                            savedThemes={savedThemes}
                            setSavedThemes={setSavedThemes}
                        />

                        {/* 4. Typography */}
                        <TypographyControls config={config} setConfig={setConfig} />

                        {/* 5. Shape & Layout */}
                        <LayoutControls config={config} setConfig={setConfig} />

                        {/* 9. Effects */}
                        <EffectControls config={config} setConfig={setConfig} />
                    </div>
                )}


                {activeTab === 'component' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        {/* Design Mode: Always show ModularControlPanel when a component is selected */}
                        {mode === 'design' ? (
                            <>
                                <ModularControlPanel config={config} setConfig={setConfig} />
                                <ComponentControls config={config} setConfig={setConfig} />
                            </>
                        ) : currentView === 'home' ? (
                            <div className="p-8 text-center opacity-50 text-xs">
                                Select a component from the sidebar to view specific controls.
                            </div>
                        ) : (
                            <>
                                <ModularControlPanel config={config} setConfig={setConfig} />
                                <ComponentControls config={config} setConfig={setConfig} />
                            </>
                        )}
                    </div>
                )}

                {activeTab === 'interaction' && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <PhysicsControls config={config} setConfig={setConfig} currentView={currentView} />
                        {/* Only show Motion controls if strictly relevant, like Marquee */}
                        {(currentView === 'marquee' || activeTab === 'interaction') && (
                            <MotionControls config={config} setConfig={setConfig} />
                        )}
                        <AestheticControls config={config} setConfig={setConfig} />
                    </div>
                )}

                {/* Anatomy Mode Toggle (Always visible at bottom of scroll) */}
                <div className="p-4 border-t border-white/10 mt-auto bg-transparent">
                    <button
                        onClick={() => setIsAnatomyMode(!isAnatomyMode)}
                        className={`
                        w-full py-3 px-4 font-black uppercase text-xs tracking-wide border transition-all flex items-center justify-center gap-2
                        ${isAnatomyMode
                                ? 'bg-neo-pink text-white border-neo-pink shadow-[0_0_15px_rgba(253,77,148,0.4)]'
                                : 'bg-transparent text-slate-400 border-white/10 hover:border-white/30 hover:bg-white/5 hover:text-white'
                            }
                    `}
                    >
                        <Ruler className="w-4 h-4" />
                        {isAnatomyMode ? 'Exit Anatomy Mode' : 'Enter Anatomy Mode'}
                    </button>
                </div>

            </div>

            {/* Footer */}
            <div className="p-2 border-t border-white/10 bg-black/40 text-[9px] font-mono text-center text-slate-600 shrink-0">
                KnowYourUI Generator v2.5
            </div>
        </div>
    );
};
