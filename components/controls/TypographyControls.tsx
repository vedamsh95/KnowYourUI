import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Type, ChevronDown, ChevronUp } from 'lucide-react';

interface TypographyControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const TypographyControls: React.FC<TypographyControlsProps> = ({ config, setConfig }) => {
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
                    <Type className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Type</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Font Family</label>
                        <select
                            value={config.fontFamily}
                            onChange={(e) => updateConfig('fontFamily', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            {['Space Grotesk', 'Inter', 'Courier Prime', 'Playfair Display', 'Outfit', 'Poppins', 'Bungee', 'Righteous', 'VT323'].map(f => (
                                <option key={f} value={f}>{f}</option>
                            ))}
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
};
