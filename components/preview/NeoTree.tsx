import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

export interface TreeItem {
    id: string;
    label: string;
    children?: TreeItem[];
}

interface NeoTreeProps {
    config: TextureConfig;
    data: TreeItem[];
    selectedId?: string;
    onSelect?: (item: TreeItem) => void;
    className?: string;
}

const TreeNode: React.FC<{
    item: TreeItem;
    config: TextureConfig;
    depth: number;
    selectedId?: string;
    onSelect?: (item: TreeItem) => void;
}> = ({ item, config, depth, selectedId, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = item.children && item.children.length > 0;
    const isSelected = selectedId === item.id;

    const handleToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (hasChildren) {
            setIsOpen(!isOpen);
        }
        onSelect && onSelect(item);
    };

    return (
        <div>
            <div
                onClick={handleToggle}
                className={`
                    flex items-center gap-2 py-1.5 px-2 rounded cursor-pointer transition-all select-none border
                    ${isSelected ? 'translate-x-1' : ''}
                `}
                style={{
                    marginLeft: depth * 20,
                    backgroundColor: isSelected ? config.colors.primary : 'transparent',
                    color: isSelected ? config.colors.surface : config.colors.text,
                    borderColor: isSelected ? config.colors.text : 'transparent',
                    boxShadow: isSelected && config.shadowOffset > 0 ? `2px 2px 0px ${config.colors.text}` : 'none'
                }}
                onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5);
                }}
                onMouseLeave={(e) => {
                    if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
                }}
            >
                <span className={`opacity-50 ${hasChildren ? 'cursor-pointer' : ''}`} onClick={(e) => {
                    if (hasChildren) {
                        e.stopPropagation();
                        setIsOpen(!isOpen);
                    }
                }}>
                    {hasChildren ? (
                        isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    ) : <span className="w-3.5" />}
                </span>

                <span style={{ color: isSelected ? config.colors.surface : config.colors.primary }}>
                    {hasChildren ? (isOpen ? <FolderOpen size={16} /> : <Folder size={16} />) : <File size={16} />}
                </span>

                <span className={`text-sm ${isSelected ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
            </div>

            {isOpen && hasChildren && item.children?.map(child => (
                <TreeNode
                    key={child.id}
                    item={child}
                    config={config}
                    depth={depth + 1}
                    selectedId={selectedId}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
};

export const NeoTree: React.FC<NeoTreeProps> = ({ config, data, selectedId, onSelect, className = '' }) => {
    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div
            className={`p-4 overflow-hidden ${className}`}
            style={{
                ...systemStyles,
                fontFamily: config.fontFamily
            }}
        >
            {data.map(item => (
                <TreeNode
                    key={item.id}
                    item={item}
                    config={config}
                    depth={0}
                    selectedId={selectedId}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
};
