import React from 'react';
import { TextureConfig } from '../../../types';
import { Layers, MousePointerClick } from 'lucide-react';

interface VariantWidgetProps {
    config: Partial<TextureConfig>;
    onChange: (key: keyof TextureConfig, value: string) => void;
}

export const VariantWidget: React.FC<VariantWidgetProps> = ({ config, onChange }) => {
    return (
        <div className="space-y-4">
            {/* Card Style Override */}
            <div>
                <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2 mb-2 text-slate-400">
                    <Layers className="w-3 h-3" /> Card Style
                </label>
                <select
                    value={config.cardStyle || ''}
                    onChange={(e) => onChange('cardStyle', e.target.value)}
                    className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white text-xs focus:border-neo-pink outline-none rounded"
                >
                    <option value="" disabled>Inherit from Global</option>
                    {['brutal', 'soft', 'retro', 'bauhaus', 'glass-frosted', 'neu-flat', 'clay-standard', 'pixel', 'holographic', 'bento', 'outline', 'material-3', 'tailwind'].map(s => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>

            {/* Button Style Override */}
            <div>
                <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2 mb-2 text-slate-400">
                    <MousePointerClick className="w-3 h-3" /> Button Style
                </label>
                <select
                    value={config.buttonStyle || ''}
                    onChange={(e) => onChange('buttonStyle', e.target.value)}
                    className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white text-xs focus:border-neo-pink outline-none rounded"
                >
                    <option value="" disabled>Inherit from Global</option>
                    {['brutal', 'glass', 'neu', 'clay', 'flat', 'outline', 'ghost', 'pixel', 'holographic', 'material-3', 'tailwind'].map(s => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};
