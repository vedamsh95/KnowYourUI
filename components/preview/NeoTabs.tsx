import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles } from './utils';
import { motion } from 'framer-motion';

interface TabItem {
    value: string;
    label: string;
    content?: React.ReactNode;
    icon?: React.ReactNode;
}

interface NeoTabsProps {
    config: TextureConfig;
    items: TabItem[];
    value?: string;
    onChange?: (value: string) => void;
    variant?: 'underline' | 'pills' | 'segmented';
    className?: string;
}

export const NeoTabs: React.FC<NeoTabsProps> = ({
    config,
    items,
    value,
    onChange,
    variant = 'underline',
    className = ''
}) => {
    const [internalValue, setInternalValue] = useState(items[0]?.value);
    const activeValue = value || internalValue;
    const handleChange = onChange || setInternalValue;

    // Use button style for tabs (interactive elements)
    const activeTabStyles = getComponentStyles(config, config.buttonStyle, undefined, true);

    const styles = {
        fontFamily: config.fontFamily,
        color: config.colors.text,
    };

    return (
        <div className={`w-full ${className}`} style={styles}>
            {/* Tab List */}
            <div className={`
                flex items-center gap-2 mb-6 relative
                ${variant === 'segmented' ? 'p-1 rounded-lg inline-flex' : 'border-b'}
                ${variant === 'pills' ? 'border-none' : ''}
            `}
                style={{
                    borderColor: variant === 'underline' ? `${config.colors.text}20` : 'transparent',
                    backgroundColor: variant === 'segmented' ? `${config.colors.text}10` : 'transparent'
                }}
            >
                {items.map((item) => {
                    const isActive = activeValue === item.value;
                    return (
                        <button
                            key={item.value}
                            onClick={() => handleChange(item.value)}
                            className={`
                                relative px-4 py-2 text-sm font-medium transition-colors duration-300 z-10
                                ${variant === 'underline' ? 'rounded-t-md hover:bg-black/5' : ''}
                                ${variant === 'pills' ? 'rounded-full' : ''}
                                ${variant === 'segmented' ? 'rounded-md flex-1' : ''}
                                ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-80'}
                            `}
                            style={{
                                color: isActive && (variant === 'pills' || variant === 'segmented') ? activeTabStyles.color : 'inherit',
                                // Remove static background/border for active state as we use motion.div
                                backgroundColor: 'transparent',
                                border: 'none',
                                boxShadow: 'none'
                            }}
                        >
                            {/* Text */}
                            <span className="relative z-10">{item.label}</span>

                            {/* Active Indicators (Liquid Physics) */}
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className={`absolute inset-0 z-0 ${variant === 'underline' ? 'bottom-0 h-0.5 top-auto' : 'rounded-' + (variant === 'pills' ? 'full' : 'md')}`}
                                    style={{
                                        backgroundColor: variant === 'underline' ? config.colors.primary : (variant === 'segmented' ? config.colors.surface : activeTabStyles.backgroundColor),
                                        boxShadow: variant === 'segmented' && config.shadowOffset > 0 ? '0 1px 3px rgba(0,0,0,0.1)' : (variant === 'pills' ? activeTabStyles.boxShadow : 'none'),
                                        border: variant === 'pills' ? activeTabStyles.border : 'none'
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 30
                                    }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {items.find(i => i.value === activeValue)?.content}
            </div>
        </div>
    );
};
