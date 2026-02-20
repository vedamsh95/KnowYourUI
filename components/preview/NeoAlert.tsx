import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoAlertProps {
    config: TextureConfig;
    variant?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
    onClose?: () => void;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoAlert: React.FC<NeoAlertProps> = ({
    config,
    variant = 'info',
    title,
    children,
    icon,
    onClose,
    className = '',
    style
}) => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    const variantStyles = {
        info: { color: '#3b82f6', icon: <Info size={20} /> },
        success: { color: '#22c55e', icon: <CheckCircle2 size={20} /> },
        warning: { color: '#eab308', icon: <AlertTriangle size={20} /> },
        error: { color: '#ef4444', icon: <XCircle size={20} /> },
    }[variant];

    const currentIcon = icon || variantStyles.icon;
    const baseColor = variantStyles.color;

    // Use card styles but override bg to be tinted
    const systemStyles = getComponentStyles(config, config.cardStyle, undefined, false);

    // Tint the background based on variant
    // We use a light tint of the variant color, or if glass/neu, we might just tint the text/border.
    // For simplicity and visibility, let's use a weak tint of the variant color mixed with surface.
    const tintColor = hexToRgba(baseColor, 10);

    return (
        <div
            className={`
                relative w-full p-4 flex gap-3
                ${className}
            `}
            style={{
                ...systemStyles,
                backgroundColor: tintColor, // Override base bg
                borderColor: hexToRgba(baseColor, 30), // Tinted border
                color: config.colors.text,
                ...style
            }}
        >
            <div className={`flex-shrink-0`} style={{ color: baseColor }}>
                {currentIcon}
            </div>

            <div className="flex-1 min-w-0">
                {title && <h5 className={`font-bold mb-1`} style={{ color: baseColor }}>{title}</h5>}
                <div className="text-sm opacity-90">{children}</div>
            </div>

            {onClose && (
                <button
                    onClick={() => setIsVisible(false)}
                    className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
                >
                    <X size={18} />
                </button>
            )}
        </div>
    );
};
