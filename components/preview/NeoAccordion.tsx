import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ChevronDown } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface AccordionItem {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
}

interface NeoAccordionProps {
    config: TextureConfig;
    items: AccordionItem[];
    allowMultiple?: boolean;
    variant?: 'default' | 'bordered';
    showSeparators?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoAccordion: React.FC<NeoAccordionProps> = ({
    config,
    items,
    allowMultiple = false,
    variant = 'default',
    showSeparators = true,
    className = '',
    style
}) => {
    const [openIds, setOpenIds] = useState<Set<string>>(new Set());

    const toggleItem = (id: string) => {
        setOpenIds((prev) => {
            const next = new Set(allowMultiple ? prev : []);
            if (prev.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const separatorColor = hexToRgba(config.colors.text, 10);
    const systemStyles = variant === 'default'
        ? getComponentStyles(config, config.cardStyle, config.colors.surface, false)
        : {
            border: `1px solid ${separatorColor}`,
            borderRadius: `${config.borderRadius}px`,
            backgroundColor: 'transparent'
        };

    return (
        <div
            className={`w-full overflow-hidden ${className}`}
            style={{
                ...systemStyles,
                display: 'flex',
                flexDirection: 'column',
                fontFamily: config.fontFamily,
                color: config.colors.text,
                ...style
            }}
        >
            {items.map((item, index) => {
                const isOpen = openIds.has(item.id);
                return (
                    <div
                        key={item.id}
                        className="group"
                        style={{ borderBottom: showSeparators && index !== items.length - 1 ? `1px solid ${separatorColor}` : 'none' }}
                    >
                        <button
                            onClick={() => toggleItem(item.id)}
                            className="w-full flex items-center justify-between p-4 text-left transition-colors"
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5)}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <span className="font-medium">{item.title}</span>
                            <ChevronDown
                                className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                size={18}
                                style={{ color: config.colors.primary }}
                            />
                        </button>
                        <div
                            className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                        >
                            <div className="overflow-hidden">
                                <div className="p-4 pt-0 text-sm opacity-80 leading-relaxed">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
