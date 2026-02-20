import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Sliders, Sun, Command, ChevronDown, ChevronUp } from 'lucide-react';

interface AestheticControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const AestheticControls: React.FC<AestheticControlsProps> = ({ config, setConfig }) => {
    const { designSystem } = config;
    const [isOpen, setIsOpen] = useState(true);

    const updateAesthetic = (category: keyof TextureConfig['aestheticConfig'], key: string, value: any) => {
        setConfig(prev => ({
            ...prev,
            aestheticConfig: {
                ...prev.aestheticConfig,
                [category]: {
                    ...prev.aestheticConfig?.[category],
                    [key]: value
                }
            }
        }));
    };

    // Render controls based on verify Active Design System
    const renderControls = () => {
        // Force type inference to know this has keys
        const aesthetic = config.aestheticConfig || {} as any;

        switch (designSystem) {
            case 'neumorphism': {
                const neu = aesthetic.neumorphism || { intensity: 50, lightSource: 135, shape: 'flat', glowIntensity: 0, surfaceCurve: 'flat' };
                return (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Intensity (Depth)</label>
                                <span className="text-xs font-mono opacity-50 text-white">{neu.intensity}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={neu.intensity}
                                onChange={(e) => updateAesthetic('neumorphism', 'intensity', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-pink" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Glow (Pro)</label>
                                <span className="text-xs font-mono opacity-50 text-white">{neu.glowIntensity || 0}%</span>
                            </div>
                            <input type="range" min="0" max="50" value={neu.glowIntensity || 0}
                                onChange={(e) => updateAesthetic('neumorphism', 'glowIntensity', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500" />
                        </div>
                    </div>
                );
            }

            case 'glassmorphism': {
                const glass = aesthetic.glassmorphism || { blur: 16, saturation: 110, borderOpacity: 20 };
                return (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Blur</label>
                                <span className="text-xs font-mono opacity-50 text-white">{glass.blur}px</span>
                            </div>
                            <input type="range" min="0" max="40" value={glass.blur}
                                onChange={(e) => updateAesthetic('glassmorphism', 'blur', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-pink" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Refraction</label>
                                <span className="text-xs font-mono opacity-50 text-white">{glass.refraction || 0}px</span>
                            </div>
                            <input type="range" min="0" max="20" value={glass.refraction || 0}
                                onChange={(e) => updateAesthetic('glassmorphism', 'refraction', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-cyan" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Aberration</label>
                                <span className="text-xs font-mono opacity-50 text-white">{glass.chromaticAberration || 0}px</span>
                            </div>
                            <input type="range" min="0" max="10" value={glass.chromaticAberration || 0}
                                onChange={(e) => updateAesthetic('glassmorphism', 'chromaticAberration', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500" />
                        </div>
                    </div>
                );
            }

            case 'claymorphism': {
                const clay = aesthetic.claymorphism || { depth: 20, shadow: '#000000', gloss: 0 };
                return (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Inflation</label>
                                <span className="text-xs font-mono opacity-50 text-white">{clay.depth}px</span>
                            </div>
                            <input type="range" min="5" max="50" value={clay.depth}
                                onChange={(e) => updateAesthetic('claymorphism', 'depth', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-pink" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Glossiness</label>
                                <span className="text-xs font-mono opacity-50 text-white">{clay.gloss || 0}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={clay.gloss || 0}
                                onChange={(e) => updateAesthetic('claymorphism', 'gloss', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white" />
                        </div>
                    </div>
                );
            }

            case 'retro': {
                const retro = aesthetic.retro || { noiseOpacity: 10, pixelSize: 2 };
                return (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Noise</label>
                                <span className="text-xs font-mono opacity-50 text-white">{retro.noiseOpacity}%</span>
                            </div>
                            <input type="range" min="0" max="50" value={retro.noiseOpacity}
                                onChange={(e) => updateAesthetic('retro', 'noiseOpacity', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-pink" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase opacity-70 text-slate-400">Scanlines</label>
                                <span className="text-xs font-mono opacity-50 text-white">{retro.scanlines || 0}%</span>
                            </div>
                            <input type="range" min="0" max="50" value={retro.scanlines || 0}
                                onChange={(e) => updateAesthetic('retro', 'scanlines', parseInt(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-500" />
                        </div>
                    </div>
                );
            }

            case 'brutal': {
                const brutal = aesthetic.brutalism || { shadowPattern: 'solid' };
                return (
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold uppercase opacity-70 mb-2 block text-slate-400">Shadow Texture</label>
                            <div className="flex gap-2">
                                {['solid', 'dots', 'lines'].map((pattern) => (
                                    <button
                                        key={pattern}
                                        onClick={() => updateAesthetic('brutalism', 'shadowPattern', pattern)}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase border hover:bg-white/10 transition-colors ${brutal.shadowPattern === pattern ? 'bg-white/10 text-neo-pink border-neo-pink' : 'bg-transparent text-slate-400 border-white/10'}`}
                                    >
                                        {pattern}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            }

            default:
                return (
                    <div className="text-center py-6 opacity-30 text-xs text-white">
                        Select an advanced aesthetic (Glass, Neu, Clay, Retro) to see Pro settings.
                    </div>
                );
        }
    };

    return (
        <div className="border-b border-white/10 mb-2">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Command className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Aesthetics</span>
                </div>
                <Sliders className="w-4 h-4 opacity-50 text-white" />
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    {renderControls()}
                </div>
            )}
        </div>
    );
};
