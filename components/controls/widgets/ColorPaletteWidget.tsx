import React from 'react';
import { ColorPalette } from '../../../types';

interface ColorPaletteWidgetProps {
    colors: Partial<ColorPalette>; // Can be partial for overrides display, but for editing we might Need full? 
    // Actually, for display we can show whatever is passed.
    onChange: (key: keyof ColorPalette, value: string) => void;
    showOpacities?: boolean;
}

export const ColorPaletteWidget: React.FC<ColorPaletteWidgetProps> = ({
    colors,
    onChange
}) => {
    return (
        <div className="space-y-4">
            {Object.entries(colors).map(([key, value]) => {
                // Ensure value is a string, skip if undefined (though ColorPalette shouldn't have undefined if full)
                if (typeof value !== 'string') return null;

                return (
                    <div key={key} className="flex items-center justify-between">
                        <span className="text-sm font-bold uppercase">{key}</span>
                        <div className="flex items-center gap-2">
                            <span className="font-mono text-xs opacity-50">{value}</span>
                            <input
                                type="color"
                                value={value}
                                onChange={(e) => onChange(key as keyof ColorPalette, e.target.value)}
                                className="w-8 h-8 rounded-none border-2 border-neo-dark cursor-pointer"
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
