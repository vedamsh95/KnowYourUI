import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { useDesign } from '../../context/DesignContext';
import {
    Box, Type, Palette, Layout, MousePointer2,
    Maximize, Sparkles, Move, Settings2, Trash2
} from 'lucide-react';

// Widgets
import { ColorPaletteWidget } from './widgets/ColorPaletteWidget';
import { VariantWidget } from './widgets/VariantWidget';
import { DimensionsWidget } from './widgets/DimensionsWidget';
import { EffectsWidget } from './widgets/EffectsWidget';
import { TransformWidget } from './widgets/TransformWidget';

interface ModularControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const ModularControlPanel: React.FC<ModularControlsProps> = ({ config, setConfig }) => {
    const { selectedId } = useDesign();
    const [activeTab, setActiveTab] = useState<'style' | 'layout' | 'effects' | 'weird'>('style');

    if (!selectedId) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center opacity-60">
                <MousePointer2 className="w-12 h-12 mb-4 animate-bounce" />
                <h3 className="font-bold text-lg uppercase">No Component Selected</h3>
                <p className="text-sm mt-2">Click on any component in the preview area to edit its specific properties.</p>
            </div>
        );
    }

    // 1. Get existing override or default to empty
    const currentOverride = config.overrides?.[selectedId] || {};

    // 2. Helper to update override (merging with existing override)
    const updateOverride = (updates: Partial<TextureConfig>) => {
        setConfig(prev => ({
            ...prev,
            overrides: {
                ...prev.overrides,
                [selectedId]: {
                    ...prev.overrides[selectedId], // Keep other overrides for this ID
                    ...updates
                }
            }
        }));
    };

    // 3. Helper to update deeply nested aesthetic config
    const updateAestheticOverride = (category: keyof TextureConfig['aestheticConfig'], key: string, value: any) => {
        // We need the BASE aesthetic config to merge against, otherwise we lose defaults
        const baseAesthetic = config.aestheticConfig;
        const currentAestheticOverride = currentOverride.aestheticConfig || {};

        const newAestheticConfig = {
            ...currentAestheticOverride,
            [category]: {
                ...(baseAesthetic[category] || {}), // Start with base defaults
                ...(currentAestheticOverride[category] || {}), // Apply existing overrides
                [key]: value // Apply new value
            }
        };

        updateOverride({ aestheticConfig: newAestheticConfig as any });
    };

    // 4. Helper to update transform
    const updateTransform = (key: keyof NonNullable<TextureConfig['transform']>, value: number) => {
        const currentTransform = currentOverride.transform || { rotate: 0, scale: 1, skewX: 0, skewY: 0 };
        updateOverride({
            transform: {
                ...currentTransform,
                [key]: value
            }
        });
    };

    // 5. Helper to clear specific override key
    const clearOverride = (key: keyof TextureConfig) => {
        setConfig(prev => {
            const newOverrides = { ...prev.overrides };
            if (newOverrides[selectedId]) {
                const { [key]: _, ...rest } = newOverrides[selectedId]!;
                const updatedOverride = { ...rest };

                newOverrides[selectedId] = updatedOverride;

                // If empty, delete the ID entry entirely
                if (Object.keys(updatedOverride).length === 0) {
                    delete newOverrides[selectedId];
                }
            }
            return { ...prev, overrides: newOverrides };
        });
    };

    // Computed Effective Values (for display)
    // Resolve Colors: Use override if exists, else clone global
    const effectiveColors = currentOverride.colors || { ...config.colors };

    const updateColor = (key: keyof import('../../types').ColorPalette, value: string) => {
        if (activeTab !== 'style') setActiveTab('style');
        const newColors = { ...effectiveColors, [key]: value };
        updateOverride({ colors: newColors });
    };

    const resetAll = () => {
        setConfig(prev => {
            const newOverrides = { ...prev.overrides };
            delete newOverrides[selectedId];
            return { ...prev, overrides: newOverrides };
        });
    };

    return (
        <div className="flex flex-col h-full bg-transparent">
            {/* Header / ID Display */}
            <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center shrink-0">
                <div>
                    <h3 className="font-black uppercase text-xs text-white mb-1">Editing</h3>
                    <code className="text-xs font-mono bg-black/40 text-neo-cyan px-2 py-1 rounded border border-white/10 block text-center min-w-[120px]">
                        {selectedId}
                    </code>
                </div>
                {config.overrides[selectedId] && (
                    <button
                        onClick={resetAll}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors text-xs font-bold uppercase flex items-center gap-1"
                        title="Reset All Overrides"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10 bg-black/20 shrink-0 overflow-x-auto hide-scrollbar">
                <button
                    onClick={() => setActiveTab('style')}
                    className={`flex-1 p-3 flex flex-col items-center gap-1 text-[10px] font-bold uppercase transition-colors whitespace-nowrap
                    ${activeTab === 'style' ? 'bg-white/10 border-b-2 border-neo-pink text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                >
                    <Palette className="w-4 h-4" /> Style
                </button>
                <button
                    onClick={() => setActiveTab('layout')}
                    className={`flex-1 p-3 flex flex-col items-center gap-1 text-[10px] font-bold uppercase transition-colors whitespace-nowrap
                    ${activeTab === 'layout' ? 'bg-white/10 border-b-2 border-neo-pink text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                >
                    <Layout className="w-4 h-4" /> Layout
                </button>
                <button
                    onClick={() => setActiveTab('effects')}
                    className={`flex-1 p-3 flex flex-col items-center gap-1 text-[10px] font-bold uppercase transition-colors whitespace-nowrap
                    ${activeTab === 'effects' ? 'bg-white/10 border-b-2 border-neo-pink text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                >
                    <Sparkles className="w-4 h-4" /> Effects
                </button>
                <button
                    onClick={() => setActiveTab('weird')}
                    className={`flex-1 p-3 flex flex-col items-center gap-1 text-[10px] font-bold uppercase transition-colors whitespace-nowrap
                    ${activeTab === 'weird' ? 'bg-white/10 border-b-2 border-neo-pink text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                >
                    <Move className="w-4 h-4" /> Weird
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 pb-20 space-y-8 animate-in fade-in duration-300">

                {activeTab === 'style' && (
                    <>
                        <section>
                            <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                                <Palette className="w-3 h-3" /> Color Palette
                            </h4>
                            <ColorPaletteWidget colors={effectiveColors} onChange={updateColor} />
                        </section>
                        <hr className="border-white/10" />
                        <section>
                            <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                                <Settings2 className="w-3 h-3" /> Variants
                            </h4>
                            <VariantWidget config={currentOverride} onChange={(k, v) => updateOverride({ [k]: v })} />
                        </section>
                        <hr className="border-white/10" />
                        <section>
                            <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                                <Type className="w-3 h-3" /> Typography
                            </h4>
                            <select
                                value={currentOverride.fontFamily || ""}
                                onChange={(e) => updateOverride({ fontFamily: e.target.value as any })}
                                className="w-full p-2 bg-black/40 border border-white/10 focus:border-neo-pink text-white text-xs font-bold rounded outline-none"
                            >
                                <option value="" disabled>Inherit Global Font</option>
                                {['Space Grotesk', 'Inter', 'Courier Prime', 'Playfair Display', 'Outfit', 'Poppins', 'Bungee', 'Righteous', 'VT323'].map(f => (
                                    <option key={f} value={f}>{f}</option>
                                ))}
                            </select>
                        </section>
                    </>
                )}

                {activeTab === 'layout' && (
                    <section>
                        <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                            <Maximize className="w-3 h-3" /> Dimensions
                        </h4>
                        <DimensionsWidget config={currentOverride} onChange={(k, v) => updateOverride({ [k]: v })} />
                    </section>
                )}

                {activeTab === 'effects' && (
                    <section>
                        <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                            <Sparkles className="w-3 h-3" /> Visual Effects
                        </h4>
                        <EffectsWidget config={currentOverride} onChange={(k, v) => updateOverride({ [k]: v })} />
                    </section>
                )}

                {activeTab === 'weird' && (
                    <section>
                        <h4 className="text-xs font-black uppercase mb-3 flex items-center gap-2 text-slate-400">
                            <Move className="w-3 h-3" /> Transforms
                        </h4>
                        <TransformWidget transform={currentOverride.transform || { rotate: 0, scale: 1, skewX: 0, skewY: 0 }} onChange={updateTransform} />
                        <p className="text-[10px] opacity-40 italic mt-4">
                            Apply specific rotations, scaling, and skewing to create unique, non-uniform layouts.
                        </p>
                    </section>
                )}

            </div>
        </div>
    );
};
