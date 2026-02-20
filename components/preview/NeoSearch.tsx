import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Search, X } from 'lucide-react';
import { getComponentStyles } from './utils';

interface NeoSearchProps {
    config: TextureConfig;
    placeholder?: string;
    onSearch?: (value: string) => void;
    className?: string;
    width?: string;
}

export const NeoSearch: React.FC<NeoSearchProps> = ({
    config,
    placeholder = 'Search...',
    onSearch,
    className = '',
    width = 'w-64'
}) => {
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        if (onSearch) onSearch(newValue);
    };

    const clearSearch = () => {
        setValue('');
        if (onSearch) onSearch('');
    };

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface);

    return (
        <div
            className={`relative flex items-center ${width} ${className}`}
            style={{ fontFamily: config.fontFamily }}
        >
            <Search
                size={18}
                className={`absolute left-3 transition-colors duration-300 pointer-events-none z-10`}
                style={{ color: isFocused ? config.colors.primary : config.colors.text, opacity: isFocused ? 1 : 0.5 }}
            />
            <input
                type="text"
                value={value}
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholder}
                className="w-full pl-10 pr-10 outline-none transition-all duration-300"
                style={{
                    ...systemStyles,
                    paddingTop: '8px',
                    paddingBottom: '8px',
                    paddingLeft: '40px',
                    paddingRight: '40px',
                    color: config.colors.text,
                    backgroundColor: systemStyles.backgroundColor, // Use system bg
                    borderRadius: '9999px', // Search is usually pill shaped
                    borderColor: isFocused ? config.colors.primary : systemStyles.borderColor,
                    boxShadow: isFocused && config.shadowOffset > 0 ? `0 0 0 2px ${config.colors.primary}20` : systemStyles.boxShadow
                }}
            />
            {value && (
                <button
                    onClick={clearSearch}
                    className="absolute right-3 hover:opacity-100 transition-opacity z-10"
                    style={{ color: config.colors.text, opacity: 0.5 }}
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
};
