import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MousePointerClick, ChevronDown, ChevronUp } from 'lucide-react';

interface ComponentControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const ComponentControls: React.FC<ComponentControlsProps> = ({ config, setConfig }) => {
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
                    <MousePointerClick className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Components</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Card Style</label>
                        <select
                            value={config.cardStyle}
                            onChange={(e) => updateConfig('cardStyle', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            {['brutal', 'soft', 'retro', 'bauhaus', 'glass-frosted', 'neu-flat', 'clay-standard', 'pixel', 'holographic', 'bento', 'outline', 'material-3', 'tailwind'].map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Button Style</label>
                        <select
                            value={config.buttonStyle}
                            onChange={(e) => updateConfig('buttonStyle', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            {['brutal', 'glass', 'neu', 'clay', 'flat', 'outline', 'ghost', 'pixel', 'holographic', 'material-3', 'tailwind'].map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Navigation Style</label>
                        <select
                            value={config.navStyle}
                            onChange={(e) => updateConfig('navStyle', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            {['glass', 'solid', 'floating', 'minimal'].map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
};
