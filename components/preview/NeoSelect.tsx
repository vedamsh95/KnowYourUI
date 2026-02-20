import React, { useState, useRef, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { ChevronDown, Check, X, Plus, Loader2 } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils'; // Assume these utils exist

export interface SelectOption {
    value: string;
    label: string;
    group?: string;
}

interface NeoSelectProps {
    config: TextureConfig;
    options: SelectOption[];
    value?: string | string[]; // Single or Multi
    onChange?: (value: string | string[]) => void;
    onCreate?: (inputValue: string) => void;
    placeholder?: string;
    multiple?: boolean;
    searchable?: boolean;
    creatable?: boolean;
    isLoading?: boolean;
    variant?: 'filled' | 'outlined' | 'standard';
    className?: string;
}

export const NeoSelect: React.FC<NeoSelectProps> = ({
    config,
    options,
    value,
    onChange,
    onCreate,
    placeholder = 'Select...',
    multiple = false,
    searchable = false,
    creatable = false,
    isLoading = false,
    variant = 'outlined',
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);

    // Initial value handling
    const [internalValue, setInternalValue] = useState<string | string[]>(multiple ? [] : '');
    const activeValue = value !== undefined ? value : internalValue;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const handleSelect = (optionValue: string) => {
        if (multiple) {
            const currentArray = (Array.isArray(activeValue) ? activeValue : []) as string[];
            const newValue = currentArray.includes(optionValue)
                ? currentArray.filter(v => v !== optionValue)
                : [...currentArray, optionValue];

            if (onChange) onChange(newValue);
            else setInternalValue(newValue);
        } else {
            if (onChange) onChange(optionValue);
            else setInternalValue(optionValue);
            setIsOpen(false);
        }
    };

    const handleCreate = () => {
        if (onCreate && searchTerm.trim()) {
            onCreate(searchTerm.trim());
            if (!multiple) setIsOpen(false);
            setSearchTerm('');
        }
    };

    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Grouping Logic
    const groupedOptions = filteredOptions.reduce((acc, opt) => {
        const group = opt.group || 'Other';
        if (!acc[group]) acc[group] = [];
        acc[group].push(opt);
        return acc;
    }, {} as Record<string, SelectOption[]>);

    const hasGroups = options.some(o => o.group);

    const getDisplayValue = () => {
        if (multiple) {
            const selected = (Array.isArray(activeValue) ? activeValue : []) as string[];
            if (selected.length === 0) return <span className="opacity-50">{placeholder}</span>;
            return (
                <div className="flex flex-wrap gap-1">
                    {selected.map(val => {
                        const opt = options.find(o => o.value === val);
                        return (
                            <span
                                key={val}
                                className="px-1.5 py-0.5 rounded text-xs flex items-center gap-1 border"
                                style={{
                                    backgroundColor: hexToRgba(config.colors.text, 5),
                                    borderColor: hexToRgba(config.colors.text, 10)
                                }}
                            >
                                {opt?.label || val}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelect(val);
                                    }}
                                    className="hover:text-red-500"
                                >
                                    <X size={10} />
                                </button>
                            </span>
                        );
                    })}
                </div>
            );
        } else {
            const selected = options.find(o => o.value === activeValue);
            return selected ? selected.label : <span className="opacity-50">{placeholder}</span>;
        }
    };

    // System styles for the dropdown
    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div ref={containerRef} className={`relative w-full ${className}`} style={{ fontFamily: config.fontFamily }}>
            {/* Trigger */}
            <div
                onClick={() => !isLoading && setIsOpen(!isOpen)}
                className={`
                    w-full px-4 py-2 rounded-lg border flex items-center justify-between cursor-pointer transition-all duration-300 min-h-[42px]
                    ${isLoading ? 'opacity-70 cursor-wait' : ''}
                `}
                style={{
                    backgroundColor: variant === 'filled' ? hexToRgba(config.colors.text, 5) : config.colors.surface,
                    color: config.colors.text,
                    border: isOpen
                        ? `2px solid ${config.colors.primary}`
                        : (variant === 'standard' ? 'none' : `1px solid ${hexToRgba(config.colors.text, 20)}`),
                    borderBottom: variant === 'standard' ? `1px solid ${hexToRgba(config.colors.text, 50)}` : undefined,
                    boxShadow: isOpen && config.shadowOffset > 0 ? `0 0 0 2px ${hexToRgba(config.colors.primary, 20)}` : 'none'
                }}
            >
                <div className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
                    {isLoading ? (
                        <div className="flex items-center gap-2 opacity-50">
                            <Loader2 size={16} className="animate-spin" />
                            <span>Loading...</span>
                        </div>
                    ) : getDisplayValue()}
                </div>
                {!isLoading && (
                    <ChevronDown size={16} className={`ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                )}
            </div>

            {/* Dropdown */}
            {isOpen && (
                <div
                    className="absolute z-50 w-full mt-2 rounded-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                    style={{
                        ...systemStyles,
                        color: config.colors.text
                    }}
                >
                    {(searchable || creatable) && (
                        <div
                            className="p-2 border-b"
                            style={{
                                backgroundColor: hexToRgba(config.colors.text, 5),
                                borderColor: hexToRgba(config.colors.text, 10)
                            }}
                        >
                            <input
                                type="text"
                                placeholder={creatable ? "Search or create..." : "Search..."}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && creatable && searchTerm) {
                                        handleCreate();
                                    }
                                }}
                                className="w-full px-2 py-1 rounded text-sm outline-none focus:ring-2"
                                style={{
                                    backgroundColor: config.colors.surface,
                                    border: `1px solid ${hexToRgba(config.colors.text, 20)}`,
                                    color: config.colors.text
                                }}
                                autoFocus
                            />
                        </div>
                    )}

                    <div className="max-h-60 overflow-y-auto p-1">
                        {/* Creatable Option */}
                        {creatable && searchTerm && !filteredOptions.some(o => o.label.toLowerCase() === searchTerm.toLowerCase()) && (
                            <div
                                onClick={handleCreate}
                                className="px-3 py-2 rounded-md cursor-pointer flex items-center gap-2 hover:bg-black/5 text-sm font-bold"
                                style={{ color: config.colors.primary }}
                            >
                                <Plus size={14} />
                                Create "{searchTerm}"
                            </div>
                        )}

                        {/* Options */}
                        {Object.keys(groupedOptions).length > 0 ? (
                            Object.entries(groupedOptions).map(([group, groupOptions]) => (
                                <div key={group}>
                                    {hasGroups && (
                                        <div className="px-3 py-1 text-xs font-bold opacity-50 uppercase tracking-wider mt-2 mb-1">
                                            {group}
                                        </div>
                                    )}
                                    {groupOptions.map(opt => {
                                        const isSelected = multiple
                                            ? ((activeValue as string[]) || []).includes(opt.value)
                                            : activeValue === opt.value;

                                        return (
                                            <div
                                                key={opt.value}
                                                onClick={() => handleSelect(opt.value)}
                                                className={`
                                                    px-3 py-2 rounded-md cursor-pointer flex items-center justify-between text-sm transition-colors mx-1
                                                `}
                                                style={{
                                                    backgroundColor: isSelected
                                                        ? config.colors.text
                                                        : 'transparent',
                                                    color: isSelected
                                                        ? config.colors.surface
                                                        : config.colors.text,
                                                    fontWeight: isSelected ? 'bold' : 'normal',
                                                }}
                                                onMouseEnter={(e) => {
                                                    if (!isSelected) e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5);
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
                                                }}
                                            >
                                                <span>{opt.label}</span>
                                                {isSelected && <Check size={14} />}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))
                        ) : (
                            !creatable && <div className="p-3 text-center text-sm opacity-50">No options found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
