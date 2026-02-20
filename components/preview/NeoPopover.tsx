import React, { useState, useRef, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoPopoverProps {
    config: TextureConfig;
    trigger: React.ReactNode;
    content: React.ReactNode;
    className?: string;
}

export const NeoPopover: React.FC<NeoPopoverProps> = ({
    config,
    trigger,
    content,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div className={`relative inline-block ${className}`} ref={containerRef}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer"
            >
                {trigger}
            </div>

            {isOpen && (
                <div
                    className="absolute z-50 mt-2 p-4 min-w-[200px] animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        top: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        ...systemStyles,
                        color: config.colors.text,
                        fontFamily: config.fontFamily
                    }}
                >
                    {content}
                    {/* Arrow */}
                    <div
                        className="absolute top-[-5px] left-1/2 -ml-[5px] w-2.5 h-2.5 rotate-45 border-l border-t"
                        style={{
                            backgroundColor: config.colors.surface,
                            borderColor: hexToRgba(config.colors.text, 20)
                        }}
                    />
                </div>
            )}
        </div>
    );
};
