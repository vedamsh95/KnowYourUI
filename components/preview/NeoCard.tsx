
import React from 'react';
import { TextureConfig } from '../../types';
import { getMuiCardSx, getComponentStyles, hexToRgba, getM3Surface, getM3Shadow } from './utils';
import Card from '@mui/material/Card';

interface NeoProps {
    config: TextureConfig;
    id?: string; // Modular Override ID
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
    onClick?: () => void;
}

export const NeoCard: React.FC<NeoProps & { variant?: 'primary' | 'secondary' | 'surface' | 'glass' | 'outline' }> = ({
    config,
    id,
    className = '',
    children,
    variant = 'surface',
    onClick,
    style
}) => {
    // Merge Global Config with Instance Overrides if ID is provided
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    let bg = activeConfig.colors.surface;
    if (variant === 'primary') bg = activeConfig.colors.primary;
    if (variant === 'secondary') bg = activeConfig.colors.secondary;
    if (variant === 'glass') bg = hexToRgba(activeConfig.colors.surface, 30); // Glass effect
    if (variant === 'outline') bg = 'transparent';

    // --- ADAPTER PATTERN: MATERIAL UI (M3) ---
    if (activeConfig.techStack === 'mui') {
        const sx = getMuiCardSx(activeConfig, bg);

        // In M3, cards have ripple if they are clickable.
        // We simulate this by checking if onClick exists.
        // Ideally we'd use <CardActionArea> but simple onClick on Card works in MUI for basic touch target.
        return (
            <Card
                sx={{ ...sx, ...style }}
                className={className}
                onClick={onClick}
                // Add elevation logic for M3
                elevation={activeConfig.shadowOffset === 0 ? 0 : Math.min(24, Math.ceil(activeConfig.shadowOffset / 2))}
            >
                {children}
            </Card>
        );
    }

    // --- DEFAULT (Tailwind/CSS) ---
    const systemStyles = getComponentStyles(activeConfig, activeConfig.cardStyle, bg, false);
    const showPattern = activeConfig.cardStyle === 'retro';

    // Glass / Outline specific styles
    const extraStyles: React.CSSProperties = {};
    if (variant === 'glass') {
        extraStyles.backdropFilter = 'blur(12px)';
        extraStyles.border = `1px solid ${hexToRgba(activeConfig.colors.text, 10)}`;
        extraStyles.boxShadow = 'none'; // Glass usually implies subtle or no shadow
    }
    if (variant === 'outline') {
        extraStyles.border = `2px solid ${activeConfig.colors.text}`;
        extraStyles.boxShadow = 'none';
    }

    // --- TRANSFORM LOGIC ---
    const transformStyles = activeConfig.transform ? {
        transform: `rotate(${activeConfig.transform.rotate}deg) scale(${activeConfig.transform.scale}) skew(${activeConfig.transform.skewX}deg, ${activeConfig.transform.skewY}deg)`
    } : {};

    return (
        <div
            className={`relative p-6 overflow-hidden ${className}`}
            style={{ ...systemStyles, ...extraStyles, ...transformStyles, ...style }}
            onClick={onClick}
        >
            {showPattern && (
                <div
                    className="absolute inset-1 pointer-events-none"
                    style={{
                        border: `2px solid ${activeConfig.colors.text}`,
                        opacity: 0.1
                    }}
                />
            )}

            {/* Pattern Overlay Logic */}
            {activeConfig.textureType !== 'none' && (
                <div className={`absolute inset-0 pointer-events-none opacity-20
            ${activeConfig.textureType === 'dots' ? 'bg-dots' : ''}
            ${activeConfig.textureType === 'grid' ? 'bg-grid' : ''}
            ${activeConfig.textureType === 'diagonal' ? 'bg-diagonal' : ''}
            ${activeConfig.textureType === 'noise' ? 'bg-noise' : ''}
          `} />
            )}

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};
