import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface EffectControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const EffectControls: React.FC<EffectControlsProps> = ({ config, setConfig }) => {
    const [isOpen, setIsOpen] = useState(false);

    const updateConfig = (key: keyof TextureConfig, value: any) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Effects</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Surface Opacity (%)</label>
                            <div className="text-right text-xs font-mono text-white">{config.surfaceOpacity}%</div>
                        </div>
                        <input
                            type="range" min="0" max="100"
                            value={config.surfaceOpacity}
                            onChange={(e) => updateConfig('surfaceOpacity', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Texture Overlay</label>
                        <select
                            value={config.textureType}
                            onChange={(e) => updateConfig('textureType', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            {['none', 'noise', 'dots', 'grid', 'diagonal'].map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>

                    {(config.designSystem === 'glassmorphism' || config.designSystem === 'glass-2' || config.navStyle === 'glass' || config.cardStyle.includes('glass')) && (
                        <div className="mb-4">
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Glass Blur (px)</label>
                                <div className="text-right text-xs font-mono text-white">{config.glassBlur}px</div>
                            </div>
                            <input
                                type="range" min="0" max="40"
                                value={config.glassBlur}
                                onChange={(e) => updateConfig('glassBlur', Number(e.target.value))}
                                className="w-full accent-neo-pink"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
