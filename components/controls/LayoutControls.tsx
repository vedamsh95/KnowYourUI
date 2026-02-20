import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Layout, ChevronDown, ChevronUp } from 'lucide-react';

interface LayoutControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const LayoutControls: React.FC<LayoutControlsProps> = ({ config, setConfig }) => {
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
                    <Layout className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Shape</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Card Radius (px)</label>
                            <div className="text-right text-xs font-mono text-white">{config.borderRadius}px</div>
                        </div>
                        <input
                            type="range" min="0" max="50"
                            value={config.borderRadius}
                            onChange={(e) => updateConfig('borderRadius', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Button Radius (px)</label>
                            <div className="text-right text-xs font-mono text-white">{config.buttonBorderRadius}px</div>
                        </div>
                        <input
                            type="range" min="0" max="50"
                            value={config.buttonBorderRadius}
                            onChange={(e) => updateConfig('buttonBorderRadius', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Border Width (px)</label>
                            <div className="text-right text-xs font-mono text-white">{config.borderWidth}px</div>
                        </div>
                        <input
                            type="range" min="0" max="10"
                            value={config.borderWidth}
                            onChange={(e) => updateConfig('borderWidth', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Shadow Offset (px)</label>
                            <div className="text-right text-xs font-mono text-white">{config.shadowOffset}px</div>
                        </div>
                        <input
                            type="range" min="0" max="20"
                            value={config.shadowOffset}
                            onChange={(e) => updateConfig('shadowOffset', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};
