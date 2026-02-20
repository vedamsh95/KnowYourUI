import React from 'react';
import { TextureConfig } from '../../../types';
import { RotateCw, Minimize2, GitCommit } from 'lucide-react';

interface TransformWidgetProps {
    transform: NonNullable<TextureConfig['transform']>;
    onChange: (key: keyof NonNullable<TextureConfig['transform']>, value: number) => void;
}

export const TransformWidget: React.FC<TransformWidgetProps> = ({ transform, onChange }) => {
    // Default values if undefined (though parent should ensure existence)
    const { rotate = 0, scale = 1, skewX = 0, skewY = 0 } = transform;

    return (
        <div className="space-y-4">
            {/* Rotate */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <RotateCw className="w-3 h-3" /> Rotation
                    </label>
                    <span className="text-xs font-mono opacity-50">{rotate}°</span>
                </div>
                <input
                    type="range"
                    min="-180"
                    max="180"
                    value={rotate}
                    onChange={(e) => onChange('rotate', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Scale */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <Minimize2 className="w-3 h-3" /> Scale
                    </label>
                    <span className="text-xs font-mono opacity-50">{scale.toFixed(2)}x</span>
                </div>
                <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.05"
                    value={scale}
                    onChange={(e) => onChange('scale', parseFloat(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Skew X */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <GitCommit className="w-3 h-3" /> Skew X
                    </label>
                    <span className="text-xs font-mono opacity-50">{skewX}°</span>
                </div>
                <input
                    type="range"
                    min="-45"
                    max="45"
                    value={skewX}
                    onChange={(e) => onChange('skewX', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>

            {/* Skew Y */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold uppercase opacity-70 flex items-center gap-2">
                        <GitCommit className="w-3 h-3 rotate-90" /> Skew Y
                    </label>
                    <span className="text-xs font-mono opacity-50">{skewY}°</span>
                </div>
                <input
                    type="range"
                    min="-45"
                    max="45"
                    value={skewY}
                    onChange={(e) => onChange('skewY', parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-neo-pink"
                />
            </div>
        </div>
    );
};
