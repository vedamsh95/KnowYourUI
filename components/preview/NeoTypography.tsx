import React from 'react';
import { TextureConfig } from '../../types';

interface NeoTypographyProps {
    config: TextureConfig;
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'lead' | 'body' | 'small' | 'caption' | 'code';
    children: React.ReactNode;
    className?: string;
    weight?: 'light' | 'regular' | 'medium' | 'bold' | 'black';
    color?: string; // Optional override
    align?: 'left' | 'center' | 'right' | 'justify';
}

export const NeoTypography: React.FC<NeoTypographyProps> = ({
    config,
    variant = 'body',
    children,
    className = '',
    weight,
    color,
    align = 'left'
}) => {
    // Map variant to HTML tag
    const Component = variant.startsWith('h') ? variant : (variant === 'code' ? 'code' : 'p') as any;

    // Base Styles based on Variant
    const getVariantStyles = () => {
        switch (variant) {
            case 'h1': return { fontSize: '3rem', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1rem' }; // 48px
            case 'h2': return { fontSize: '2.25rem', lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: '0.75rem' }; // 36px
            case 'h3': return { fontSize: '1.875rem', lineHeight: 1.3, marginBottom: '0.75rem' }; // 30px
            case 'h4': return { fontSize: '1.5rem', lineHeight: 1.4, marginBottom: '0.5rem' }; // 24px
            case 'h5': return { fontSize: '1.25rem', lineHeight: 1.5, marginBottom: '0.5rem' }; // 20px
            case 'h6': return { fontSize: '1rem', lineHeight: 1.5, textTransform: 'uppercase' as const, letterSpacing: '0.05em', marginBottom: '0.5rem' }; // 16px

            case 'lead': return { fontSize: '1.25rem', lineHeight: 1.6, opacity: 0.8, marginBottom: '1rem' };
            case 'body': return { fontSize: '1rem', lineHeight: 1.6, marginBottom: '0.5rem' };
            case 'small': return { fontSize: '0.875rem', lineHeight: 1.5 };
            case 'caption': return { fontSize: '0.75rem', lineHeight: 1.4, opacity: 0.6, textTransform: 'uppercase' as const, letterSpacing: '0.05em' };
            case 'code': return { fontFamily: 'monospace', padding: '0.2em 0.4em', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.1)', fontSize: '0.9em' };
            default: return {};
        }
    };

    // Weight Mapping
    const getWeight = () => {
        if (weight) {
            switch (weight) {
                case 'light': return 300;
                case 'regular': return 400;
                case 'medium': return 500;
                case 'bold': return 700;
                case 'black': return 900;
            }
        }
        // Defaults
        if (variant.startsWith('h')) return 700;
        if (variant === 'h6' || variant === 'caption') return 600;
        return 400;
    };

    return (
        <Component
            className={className}
            style={{
                fontFamily: variant === 'code' ? 'monospace' : config.fontFamily,
                color: color || config.colors.text,
                fontWeight: getWeight(),
                textAlign: align,
                marginTop: 0,
                ...getVariantStyles()
            }}
        >
            {children}
        </Component>
    );
};
