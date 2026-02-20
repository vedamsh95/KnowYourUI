import React from 'react';
import { TextureConfig } from '../../types';
import { User } from 'lucide-react';

interface NeoAvatarProps {
    config: TextureConfig;
    src?: string;
    initials?: string;
    icon?: React.ReactNode;
    alt?: string;
    size?: 'xs' | 's' | 'm' | 'l' | 'xl';
    shape?: 'circle' | 'square' | 'soft';
    status?: 'online' | 'busy' | 'away' | 'offline';
    className?: string;
    style?: React.CSSProperties;
}

import { getComponentStyles } from './utils';
// ... props ...

export const NeoAvatar: React.FC<NeoAvatarProps> = ({
    config,
    src,
    initials,
    icon,
    alt = 'Avatar',
    size = 'm',
    shape = 'circle',
    status,
    className = '',
    style
}) => {

    const sizeMap = {
        xs: 24,
        s: 32,
        m: 40,
        l: 56,
        xl: 96
    };

    const pixelSize = sizeMap[size];

    const getRadius = () => {
        if (shape === 'circle') return '50%';
        if (shape === 'square') return `${config.borderRadius / 2}px`;
        return '30%'; // Soft
    };

    // Use card style for avatars as they are surfaces
    const systemStyles = getComponentStyles(config, config.cardStyle, undefined, false);

    const getStatusColor = () => {
        switch (status) {
            case 'online': return '#22c55e';
            case 'busy': return '#ef4444';
            case 'away': return '#eab308';
            case 'offline': return '#94a3b8';
            default: return 'transparent';
        }
    };

    return (
        <div
            className={`relative inline-block ${className}`}
            style={{ width: pixelSize, height: pixelSize, ...style }}
        >
            <div
                className="w-full h-full overflow-hidden flex items-center justify-center transition-all duration-300"
                style={{
                    ...systemStyles, // Apply system texture/shadow/border
                    borderRadius: getRadius(),
                    backgroundColor: initials || icon ? config.colors.primary : systemStyles.backgroundColor, // Use primary for initials
                    color: initials || icon ? config.colors.surface : config.colors.text,
                    padding: 0 // Reset padding
                }}
            >
                {src ? (
                    <img src={src} alt={alt} className="w-full h-full object-cover" />
                ) : initials ? (
                    <span
                        className="font-bold tracking-wider"
                        style={{ fontFamily: config.fontFamily, fontSize: pixelSize * 0.4 }}
                    >
                        {initials}
                    </span>
                ) : (
                    <div style={{ transform: `scale(${size === 'xs' ? 0.6 : 1})` }}>
                        {icon || <User size={pixelSize * 0.5} />}
                    </div>
                )}
            </div>

            {status && (
                <span
                    className="absolute bottom-0 right-0 block border-2"
                    style={{
                        width: Math.max(8, pixelSize * 0.25),
                        height: Math.max(8, pixelSize * 0.25),
                        borderRadius: '50%',
                        backgroundColor: getStatusColor(),
                        borderColor: config.colors.background
                    }}
                />
            )}
        </div>
    );
};
