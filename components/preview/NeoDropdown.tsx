import React, { useState, useRef, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { ChevronDown } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface DropdownItem {
    label: string;
    onClick?: () => void;
    icon?: React.ReactNode;
    danger?: boolean;
    separator?: boolean;
}

interface NeoDropdownProps {
    config: TextureConfig;
    trigger?: React.ReactNode; // Button or link
    label?: string; // Default button text if no trigger
    items: DropdownItem[];
    className?: string;
}

export const NeoDropdown: React.FC<NeoDropdownProps> = ({
    config,
    trigger,
    label = 'Options',
    items,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div className={`relative inline-block ${className}`} ref={dropdownRef}>
            {/* Trigger */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer"
            >
                {trigger || (
                    <button
                        className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium text-sm"
                        style={{
                            fontFamily: config.fontFamily,
                            color: config.colors.text,
                            border: `1px solid ${hexToRgba(config.colors.text, 20)}`,
                            backgroundColor: 'transparent'
                        }}
                    >
                        {label}
                        <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                )}
            </div>

            {/* Menu */}
            {isOpen && (
                <div
                    className="absolute top-full mt-2 w-48 rounded-xl p-1 z-50 animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        ...systemStyles,
                        color: config.colors.text,
                        fontFamily: config.fontFamily
                    }}
                >
                    {items.map((item, index) => {
                        if (item.separator) {
                            return <div key={index} className="h-px opacity-10 my-1" style={{ backgroundColor: config.colors.text }} />;
                        }
                        return (
                            <button
                                key={index}
                                onClick={() => { item.onClick?.(); setIsOpen(false); }}
                                className={`
                                    w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center gap-2
                                    opacity-80 hover:opacity-100
                                `}
                                style={{
                                    color: item.danger ? '#ef4444' : config.colors.text,
                                    // Use hover logic in CSS-in-JS if possible, or fallback
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = item.danger ? '#ef444410' : hexToRgba(config.colors.text, 5);
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                {item.icon && <span className="opacity-70">{item.icon}</span>}
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
