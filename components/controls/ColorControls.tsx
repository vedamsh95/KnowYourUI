import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Palette, ChevronDown, ChevronUp, Dices, AlertTriangle, Wand2 } from 'lucide-react';
import { getContrastRatio, getWCAGStatus, getAccessibleTextColor, generateWeightedPalette } from '../../utils';
import { ColorPaletteWidget } from './widgets/ColorPaletteWidget';

interface ColorControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const ColorControls: React.FC<ColorControlsProps> = ({ config, setConfig }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [randomStatus, setRandomStatus] = useState<'best' | 'mid' | 'bad' | null>(null);

    const updateColor = (key: keyof TextureConfig['colors'], value: string) => {
        setConfig(prev => ({
            ...prev,
            colors: { ...prev.colors, [key]: value }
        }));
        setRandomStatus(null);
    };

    const handleRandomize = () => {
        const { colors, type } = generateWeightedPalette();
        setConfig(prev => ({ ...prev, colors }));
        setRandomStatus(type);
    };

    const handleAutoFixContrast = () => {
        const bestTextColor = getAccessibleTextColor(config.colors.background);
        updateColor('text', bestTextColor);
        setRandomStatus('best');
    };

    const contrastRatio = getContrastRatio(config.colors.background, config.colors.text);
    const wcagStatus = getWCAGStatus(contrastRatio);

    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Palette className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Palette</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <button
                        onClick={handleRandomize}
                        className="w-full mb-4 bg-neo-dark text-white py-3 px-4 flex items-center justify-center gap-2 font-black uppercase text-xs hover:bg-gray-800 transition-colors shadow-md active:translate-y-1 active:shadow-none border border-white/10"
                    >
                        <Dices className="w-4 h-4 text-neo-pink" />
                        Feeling Lucky
                    </button>

                    {randomStatus === 'bad' && (
                        <div className="mb-4 p-3 bg-red-500/10 border-l-4 border-red-500 text-red-200 text-xs animate-in fade-in slide-in-from-top-1">
                            <div className="font-bold flex items-center gap-1 uppercase mb-1 text-red-400">
                                <AlertTriangle className="w-3 h-3" /> Bad Luck (20%)
                            </div>
                            Fails WCAG. Contrast &lt; 5:1.
                        </div>
                    )}
                    {randomStatus === 'mid' && (
                        <div className="mb-4 p-3 bg-yellow-500/10 border-l-4 border-yellow-500 text-yellow-200 text-xs animate-in fade-in slide-in-from-top-1">
                            <div className="font-bold flex items-center gap-1 uppercase mb-1 text-yellow-400">
                                Mid Roll (20%)
                            </div>
                            Decent. Contrast 5:1 - 12:1.
                        </div>
                    )}
                    {randomStatus === 'best' && (
                        <div className="mb-4 p-3 bg-green-500/10 border-l-4 border-green-500 text-green-200 text-xs animate-in fade-in slide-in-from-top-1">
                            <div className="font-bold flex items-center gap-1 uppercase mb-1 text-green-400">
                                Jackpot (60%)
                            </div>
                            Super High Contrast (&gt;12:1).
                        </div>
                    )}

                    <div className={`p-3 mb-4 rounded border ${wcagStatus.pass ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-black uppercase text-slate-300">Contrast (Text/Bg)</span>
                            <span className={`text-xs font-bold ${wcagStatus.pass ? 'text-green-400' : 'text-red-400'}`}>
                                {contrastRatio.toFixed(2)}:1 ({wcagStatus.label})
                            </span>
                        </div>
                        {!wcagStatus.pass && (
                            <button
                                onClick={handleAutoFixContrast}
                                className="w-full mt-2 flex items-center justify-center gap-2 bg-white/5 border border-red-500/30 text-red-400 text-xs font-bold py-1 hover:bg-red-500/20"
                            >
                                <Wand2 className="w-3 h-3" /> Auto-Fix Text Color
                            </button>
                        )}
                    </div>

                    <ColorPaletteWidget
                        colors={config.colors}
                        onChange={updateColor}
                    />
                </div>
            )}
        </div>
    );
};
