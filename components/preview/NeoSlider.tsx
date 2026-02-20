import React, { useState, useRef, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoSliderProps {
    config: TextureConfig;
    min?: number;
    max?: number;
    step?: number;
    value?: number | [number, number]; // Controlled
    defaultValue?: number | [number, number]; // Uncontrolled
    onChange?: (value: any) => void; // any used to simplify [number, number] handling
    className?: string;
    style?: React.CSSProperties;
    showTicks?: boolean;
    showInputs?: boolean;
}

export const NeoSlider: React.FC<NeoSliderProps> = ({
    config,
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue,
    onChange,
    className = '',
    style,
    showTicks = false,
    showInputs = false
}) => {
    // Uncontrolled state if value is undefined
    const [internalValue, setInternalValue] = useState<number | [number, number]>(defaultValue !== undefined ? defaultValue : 0);

    // Derived active value
    const activeValue = value !== undefined ? value : internalValue;

    const isRange = Array.isArray(activeValue);
    const trackRef = useRef<HTMLDivElement>(null);

    // Helpers
    const getPercentage = (val: number) => ((val - min) / (max - min)) * 100;

    // Handler for clicking/dragging on track
    const handleInteract = (clientX: number) => {
        if (!trackRef.current) return;

        const rect = trackRef.current.getBoundingClientRect();
        const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
        const rawValue = min + ((max - min) * (pct / 100));

        // Snap to step
        const steppedValue = Math.round(rawValue / step) * step;
        const finalValue = Math.min(max, Math.max(min, steppedValue));

        if (isRange) {
            const [start, end] = activeValue as [number, number];
            // Determine which thumb is closer
            const distStart = Math.abs(start - finalValue);
            const distEnd = Math.abs(end - finalValue);

            let newValue: [number, number];
            if (distStart < distEnd) {
                newValue = [Math.min(finalValue, end), end];
            } else {
                newValue = [start, Math.max(start, finalValue)];
            }
            if (onChange) onChange(newValue);
            if (value === undefined) setInternalValue(newValue);

        } else {
            if (onChange) onChange(finalValue);
            if (value === undefined) setInternalValue(finalValue);
        }
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        handleInteract(e.clientX);

        const moveHandler = (e: MouseEvent) => {
            e.preventDefault();
            handleInteract(e.clientX);
        };
        const upHandler = () => {
            document.removeEventListener('mousemove', moveHandler);
            document.removeEventListener('mouseup', upHandler);
        };
        document.addEventListener('mousemove', moveHandler);
        document.addEventListener('mouseup', upHandler);
    };

    // Render logic
    const startPct = isRange ? getPercentage((activeValue as [number, number])[0]) : 0;
    const endPct = isRange ? getPercentage((activeValue as [number, number])[1]) : getPercentage(activeValue as number);
    const widthPct = endPct - startPct;

    const thumbStyle: React.CSSProperties = {
        backgroundColor: config.colors.surface,
        border: `2px solid ${config.colors.text}`,
        boxShadow: config.designSystem === 'neumorphism' ? `2px 2px 0px ${config.colors.text}` : '0 2px 4px rgba(0,0,0,0.2)'
    };

    return (
        <div className={`flex flex-col gap-4 ${className}`} style={{ ...style, fontFamily: config.fontFamily, color: config.colors.text }}>
            <div
                className="relative w-full h-8 flex items-center cursor-pointer touch-none select-none group"
                ref={trackRef}
                onMouseDown={handleMouseDown}
            >
                {/* Track Background */}
                <div
                    className="absolute w-full h-3 rounded-full overflow-hidden"
                    style={{
                        backgroundColor: hexToRgba(config.colors.text, 10),
                        border: `2px solid ${config.colors.text}`
                    }}
                >
                    {/* Ticks */}
                    {showTicks && Array.from({ length: (max - min) / step + 1 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute top-0 bottom-0 w-[1px]"
                            style={{
                                left: `${(i * step / (max - min)) * 100}%`,
                                backgroundColor: hexToRgba(config.colors.text, 20)
                            }}
                        />
                    ))}

                    {/* Fill */}
                    <div
                        className="h-full absolute top-0 transition-all duration-75"
                        style={{
                            left: `${startPct}%`,
                            width: `${widthPct}%`,
                            backgroundColor: config.colors.primary,
                            borderRight: `2px solid ${config.colors.text}`
                        }}
                    />
                </div>

                {/* Thumbs */}
                {isRange ? (
                    <>
                        {/* Start Thumb */}
                        <div
                            className="absolute w-5 h-5 hover:scale-110 active:scale-95 transition-transform z-10 rounded-full"
                            style={{ left: `calc(${startPct}% - 10px)`, ...thumbStyle }}
                        />
                        {/* End Thumb */}
                        <div
                            className="absolute w-5 h-5 hover:scale-110 active:scale-95 transition-transform z-10 rounded-full"
                            style={{ left: `calc(${endPct}% - 10px)`, ...thumbStyle }}
                        />
                    </>
                ) : (
                    <div
                        className="absolute w-5 h-5 hover:scale-110 active:scale-95 transition-transform z-10 rounded-full"
                        style={{ left: `calc(${endPct}% - 10px)`, ...thumbStyle }}
                    />
                )}
            </div>

            {showInputs && (
                <div className="flex justify-between gap-4">
                    {isRange ? (
                        <>
                            <input
                                type="number"
                                value={(activeValue as [number, number])[0]}
                                className="w-16 p-1 text-xs border font-bold text-center bg-transparent rounded"
                                style={{ borderColor: config.colors.text }}
                                readOnly
                            />
                            <input
                                type="number"
                                value={(activeValue as [number, number])[1]}
                                className="w-16 p-1 text-xs border font-bold text-center bg-transparent rounded"
                                style={{ borderColor: config.colors.text }}
                                readOnly
                            />
                        </>
                    ) : (
                        <input
                            type="number"
                            value={activeValue as number}
                            className="w-16 p-1 text-xs border font-bold text-center bg-transparent rounded"
                            style={{ borderColor: config.colors.text }}
                            readOnly
                        />
                    )}
                </div>
            )}
        </div>
    );
};
