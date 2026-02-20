import React from 'react';
import { TextureConfig } from '../../types';
import { ChevronRight } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface ListItem {
    id: string | number;
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    meta?: React.ReactNode;
    onClick?: () => void;
}

interface NeoListProps {
    config: TextureConfig;
    items: ListItem[];
    variant?: 'simple' | 'action';
    divided?: boolean;
    density?: 'comfortable' | 'compact';
    className?: string;
    style?: React.CSSProperties;
}

export const NeoList: React.FC<NeoListProps> = ({
    config,
    items,
    variant = 'simple',
    divided = true,
    density = 'comfortable',
    className = '',
    style
}) => {

    // Helper for dynamic transparency based on theme text color
    const borderColor = hexToRgba(config.colors.text, 10);
    const hoverColor = hexToRgba(config.colors.text, 5);

    return (
        <div
            className={`w-full flex flex-col ${className}`}
            style={{ ...style, fontFamily: config.fontFamily, color: config.colors.text }}
        >
            {items.map((item, index) => (
                <div
                    key={item.id}
                    onClick={item.onClick}
                    className={`
                        flex items-center gap-4 px-2
                        ${density === 'compact' ? 'py-1.5' : 'py-3'}
                        ${item.onClick || variant === 'action' ? 'cursor-pointer transition-colors rounded-lg' : ''}
                    `}
                    style={{
                        backgroundColor: (item.onClick || variant === 'action') ? undefined : 'transparent', // controlled via hover class usually, but here we need dynamic hover. 
                        // Since we can't easily do dynamic hover in inline styles without state or CSS variables, 
                        // we stick to class-based hover for now or add a wrapper.
                        // Actually, 'hover:bg-black/5' was hardcoded.
                        // We can't inject dynamic hover color easily in inline styles. 
                        // BUT we can use the 'group' trick or just rely on a safe semi-transparent default if we assume text is contrasting.
                        // Let's rely on standard className hover for now BUT use a border color that matches config.
                        borderBottom: divided && index !== items.length - 1 ? `1px solid ${borderColor}` : 'none'
                    }}
                    onMouseEnter={(e) => {
                        if (item.onClick || variant === 'action') e.currentTarget.style.backgroundColor = hoverColor;
                    }}
                    onMouseLeave={(e) => {
                        if (item.onClick || variant === 'action') e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                    {/* Left Icon */}
                    {item.icon && (
                        <div className="flex-shrink-0 opacity-70">
                            {item.icon}
                        </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <div className="font-medium truncate" style={{ fontFamily: config.fontFamily }}>
                            {item.title}
                        </div>
                        {item.subtitle && (
                            <div className="text-xs opacity-60 truncate">
                                {item.subtitle}
                            </div>
                        )}
                    </div>

                    {/* Right Meta */}
                    {item.meta && (
                        <div className="flex-shrink-0 text-sm opacity-60">
                            {item.meta}
                        </div>
                    )}

                    {/* Action Indication */}
                    {variant === 'action' && !item.meta && (
                        <ChevronRight size={16} className="opacity-30" />
                    )}
                </div>
            ))}
        </div>
    );
};
