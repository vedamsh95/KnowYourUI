import React from 'react';
import { TextureConfig } from '../../types';

interface NeoDividerProps {
    config: TextureConfig;
    orientation?: 'horizontal' | 'vertical';
    textAlign?: 'left' | 'center' | 'right';
    align?: 'left' | 'center' | 'right'; // Alias for textAlign
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoDivider: React.FC<NeoDividerProps> = ({
    config,
    orientation = 'horizontal',
    textAlign = 'center',
    align,
    children,
    className = '',
    style
}) => {
    const isHorizontal = orientation === 'horizontal';

    const lineStyle = {
        backgroundColor: config.colors.text,
        opacity: 0.1,
        ...(isHorizontal ? { height: '1px', width: '100%' } : { width: '1px', height: '100%', minHeight: '1em' })
    };

    // Use align if provided, otherwise textAlign
    const finalAlign = align || textAlign;

    if (!children) {
        return (
            <div
                className={`${isHorizontal ? 'w-full my-4' : 'h-full mx-4 inline-block'} ${className}`}
                style={{ ...lineStyle, ...style }}
            />
        );
    }

    if (!isHorizontal) return null; // Vertical with text not supported yet

    return (
        <div className={`flex items-center w-full my-4 ${className}`} style={style}>
            <div className="flex-1" style={lineStyle} />

            {children && (
                <span
                    className={`px-3 text-xs font-bold uppercase tracking-widest opacity-50`}
                    style={{
                        fontFamily: config.fontFamily,
                        color: config.colors.text,
                        marginLeft: finalAlign === 'right' ? 'auto' : undefined,
                        marginRight: finalAlign === 'left' ? 'auto' : undefined
                    }}
                >
                    {children}
                </span>
            )}

            <div className="flex-1" style={lineStyle} />
        </div>
    );
};
