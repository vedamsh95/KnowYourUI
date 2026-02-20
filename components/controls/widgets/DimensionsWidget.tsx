import React from 'react';
import { TextureConfig } from '../../../types';
import { Target, Maximize, Move } from 'lucide-react';

interface DimensionsWidgetProps {
    config: Partial<TextureConfig>;
    onChange: (key: keyof TextureConfig, value: number) => void;
}

export const DimensionsWidget: React.FC<DimensionsWidgetProps> = ({ config, onChange }) => {
    return (
        <div className="space-y-4">
            {/* Border Radius */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Target className="w-3 h-3" /> Corner Radius
                    </label>
                    <span className="text-xs font-mono opacity-50">{config.borderRadius ?? '-'}px</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="48"
                    value={config.borderRadius ?? 0}
                    onChange={(e) => onChange('borderRadius', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Border Width */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Maximize className="w-3 h-3" /> Border Thickness
                    </label>
                    <span className="text-xs font-mono opacity-50">{config.borderWidth ?? '-'}px</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="12"
                    step="1"
                    value={config.borderWidth ?? 0}
                    onChange={(e) => onChange('borderWidth', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            <p className="text-[10px] opacity-40 italic mt-2">
                Overrides global shape settings for this specific component.
            </p>
        </div>
    );
};
