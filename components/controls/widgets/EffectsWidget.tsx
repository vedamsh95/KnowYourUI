import React from 'react';
import { TextureConfig } from '../../../types';
import { Sun, Droplets, Layers } from 'lucide-react';

interface EffectsWidgetProps {
    config: Partial<TextureConfig>;
    onChange: (key: keyof TextureConfig, value: number) => void;
}

export const EffectsWidget: React.FC<EffectsWidgetProps> = ({ config, onChange }) => {
    return (
        <div className="space-y-4">
            {/* Shadow Offset */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Sun className="w-3 h-3" /> Shadow Depth
                    </label>
                    <span className="text-xs font-mono opacity-50">{config.shadowOffset ?? '-'}px</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="20"
                    value={config.shadowOffset ?? 0}
                    onChange={(e) => onChange('shadowOffset', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Glass Blur */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Droplets className="w-3 h-3" /> Blur Strength
                    </label>
                    <span className="text-xs font-mono opacity-50">{config.glassBlur ?? '-'}px</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="40"
                    value={config.glassBlur ?? 0}
                    onChange={(e) => onChange('glassBlur', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Surface Opacity */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Layers className="w-3 h-3" /> Opacity
                    </label>
                    <span className="text-xs font-mono opacity-50">{config.surfaceOpacity ?? '-'}%</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={config.surfaceOpacity ?? 100}
                    onChange={(e) => onChange('surfaceOpacity', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>
        </div>
    );
};
