import React from 'react';
import { TextureConfig } from '../../types';
import { NeoButton } from './NeoButton';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoEmptyStateProps {
    config: TextureConfig;
    title: string;
    description?: string;
    icon?: React.ReactNode;
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
}

export const NeoEmptyState: React.FC<NeoEmptyStateProps> = ({
    config,
    title,
    description,
    icon,
    actionLabel,
    onAction,
    className = ''
}) => {

    // We want a dashed, low-emphasis look.
    // We can use the card style but override the border.
    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div
            className={`flex flex-col items-center justify-center text-center p-8 ${className}`}
            style={{
                ...systemStyles,
                // Override for empty state look
                border: `2px dashed ${hexToRgba(config.colors.text, 20)}`,
                backgroundColor: 'transparent',
                boxShadow: 'none',
                fontFamily: config.fontFamily,
                color: config.colors.text,
            }}
        >
            {icon && (
                <div
                    className="p-4 rounded-full mb-4"
                    style={{
                        backgroundColor: hexToRgba(config.colors.primary, 10),
                        color: config.colors.primary
                    }}
                >
                    {icon}
                </div>
            )}
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            {description && <p className="text-sm opacity-60 max-w-xs mb-6 leading-relaxed">{description}</p>}

            {actionLabel && onAction && (
                <NeoButton config={config} variant="primary" onClick={onAction}>
                    {actionLabel}
                </NeoButton>
            )}
        </div>
    );
};
