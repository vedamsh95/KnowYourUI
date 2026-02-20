import React from 'react';
import { TextureConfig } from '../../types';
import { hexToRgba } from './utils';

interface NeoSkeletonProps {
    config: TextureConfig;
    width?: string | number;
    height?: string | number;
    variant?: 'text' | 'circular' | 'rectangular';
    className?: string;
}

export const NeoSkeleton: React.FC<NeoSkeletonProps> = ({
    config,
    width,
    height,
    variant = 'text',
    className = ''
}) => {
    const getVariantClasses = () => {
        switch (variant) {
            case 'circular': return 'rounded-full';
            case 'rectangular': return 'rounded-lg';
            default: return 'rounded';
        }
    };

    return (
        <div
            className={`animate-pulse ${getVariantClasses()} ${className}`}
            style={{
                width: width || (variant === 'text' ? '100%' : '3rem'),
                height: height || (variant === 'text' ? '1em' : '3rem'),
                backgroundColor: hexToRgba(config.colors.text, 10)
            }}
        />
    );
};
