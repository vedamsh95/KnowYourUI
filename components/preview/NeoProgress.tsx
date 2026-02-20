import React from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoProgressProps {
    config: TextureConfig;
    value: number;
    max?: number;
    variant?: 'linear' | 'circular';
    size?: 's' | 'm' | 'l';
    color?: string;
    showValue?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoProgress: React.FC<NeoProgressProps> = ({
    config,
    value,
    max = 100,
    variant = 'linear',
    size = 'm',
    color,
    showValue = false,
    className = '',
    style
}) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));
    const finalColor = color || config.colors.primary;

    if (variant === 'circular') {
        const sizePx = { s: 40, m: 80, l: 120 }[size];
        const strokeWidth = { s: 4, m: 8, l: 12 }[size];
        const radius = (sizePx - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const offset = circumference - (percentage / 100) * circumference;

        return (
            <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: sizePx, height: sizePx, ...style }}>
                <svg className="transform -rotate-90 w-full h-full">
                    <circle
                        cx={sizePx / 2}
                        cy={sizePx / 2}
                        r={radius}
                        stroke={config.colors.text}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        className="opacity-10"
                        style={{ stroke: hexToRgba(config.colors.text, 10) }}
                    />
                    <circle
                        cx={sizePx / 2}
                        cy={sizePx / 2}
                        r={radius}
                        stroke={finalColor}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-out"
                    />
                </svg>
                {showValue && (
                    <span className="absolute font-bold text-sm" style={{ fontFamily: config.fontFamily, color: config.colors.text }}>
                        {Math.round(percentage)}%
                    </span>
                )}
            </div>
        );
    }

    // Linear
    const height = { s: 'h-1', m: 'h-2', l: 'h-4' }[size];

    // Track styles: Use 'flat' or 'neu' but usually indented.
    // We can use getComponentStyles but we might want to override bg to be darker/indented.
    // Actually, for consistency, let's use the container style but force a low opacity bg if generic.
    const trackStyles = getComponentStyles(config, config.cardStyle, undefined, false);

    return (
        <div className={`w-full flex items-center gap-3 ${className}`} style={style}>
            <div
                className={`flex-1 ${height} overflow-hidden`}
                style={{
                    backgroundColor: hexToRgba(config.colors.text, 10), // Default track
                    borderRadius: `${config.borderRadius}px`,
                    // We could apply shadow inset here if we wanted to be fancy for Neu
                    ...trackStyles,
                    // Override defaults that might break layout
                    color: undefined,
                    padding: 0,
                    border: config.designSystem === 'neumorphism' ? trackStyles.border : 'none',
                    boxShadow: config.designSystem === 'neumorphism' ?
                        `inset 2px 2px 5px ${hexToRgba(config.colors.shadow, 20)}, inset -2px -2px 5px ${hexToRgba(config.colors.surface, 80)}`
                        : 'none'
                }}
            >
                <div
                    className="h-full transition-all duration-500 ease-out"
                    style={{
                        width: `${percentage}%`,
                        backgroundColor: finalColor,
                        borderRadius: `${config.borderRadius}px`,
                        boxShadow: config.designSystem === 'glassmorphism' ? `0 0 10px ${finalColor}` : 'none'
                    }}
                />
            </div>
            {showValue && (
                <span className="text-sm font-bold w-12 text-right" style={{ fontFamily: config.fontFamily, color: config.colors.text }}>
                    {Math.round(percentage)}%
                </span>
            )}
        </div>
    );
};
