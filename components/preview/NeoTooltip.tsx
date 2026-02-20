import React, { useState } from 'react';
import { TextureConfig } from '../../types';

interface NeoTooltipProps {
    config: TextureConfig;
    children: React.ReactElement;
    content: React.ReactNode;
    position?: 'top' | 'right' | 'bottom' | 'left';
    className?: string;
}

export const NeoTooltip: React.FC<NeoTooltipProps> = ({
    config,
    children,
    content,
    position = 'top',
    className = ''
}) => {
    const [isVisible, setIsVisible] = useState(false);

    const positionStyles: React.CSSProperties = {
        position: 'absolute',
        zIndex: 50,
        ...getPositionStyles(position),
    };

    function getPositionStyles(pos: string) {
        switch (pos) {
            case 'top': return { bottom: '100%', left: '50%', transform: 'translateX(-50%) translateY(-8px)' };
            case 'bottom': return { top: '100%', left: '50%', transform: 'translateX(-50%) translateY(8px)' };
            case 'left': return { right: '100%', top: '50%', transform: 'translateY(-50%) translateX(-8px)' };
            case 'right': return { left: '100%', top: '50%', transform: 'translateY(-50%) translateX(8px)' };
            default: return {};
        }
    }

    return (
        <div
            className={`relative inline-block ${className}`}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}

            {isVisible && (
                <div
                    className="px-3 py-1.5 rounded text-xs font-bold text-white bg-black/90 shadow-xl whitespace-nowrap animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        fontFamily: config.fontFamily,
                        ...positionStyles
                    }}
                >
                    {content}
                    {/* Arrow */}
                    <div
                        className="absolute w-2 h-2 bg-black/90 rotate-45"
                        style={{
                            ...(position === 'top' ? { bottom: -4, left: '50%', marginLeft: -4 } : {}),
                            ...(position === 'bottom' ? { top: -4, left: '50%', marginLeft: -4 } : {}),
                            ...(position === 'left' ? { right: -4, top: '50%', marginTop: -4 } : {}),
                            ...(position === 'right' ? { left: -4, top: '50%', marginTop: -4 } : {}),
                        }}
                    />
                </div>
            )}
        </div>
    );
};
