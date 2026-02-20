import React from 'react';
import { TextureConfig } from '../../types';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface TableColumn<T> {
    key: string;
    header: string;
    width?: string;
    sortable?: boolean;
    render?: (item: T) => React.ReactNode;
}

interface NeoTableProps<T> {
    config: TextureConfig;
    columns: TableColumn<T>[];
    data: T[];
    striped?: boolean;
    hoverable?: boolean;
    density?: 'compact' | 'standard';
    variant?: 'modern' | 'minimal' | 'bordered';
    sortDescriptor?: { column: string; direction: 'asc' | 'desc' };
    onSort?: (column: string) => void;
    className?: string;
    style?: React.CSSProperties;
}

export function NeoTable<T extends { id: string | number }>({
    config,
    columns,
    data,
    striped = false,
    hoverable = true,
    density = 'standard',
    variant = 'modern',
    sortDescriptor,
    onSort,
    className = '',
    style
}: NeoTableProps<T>) {

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);
    const borderColor = hexToRgba(config.colors.text, 10);
    const headerBg = hexToRgba(config.colors.text, 5);
    const stripeBg = hexToRgba(config.colors.text, 2);

    return (
        <div
            className={`w-full overflow-hidden ${className}`}
            style={{
                ...systemStyles,
                // Ensure overflow hidden matches radius
                borderRadius: `${config.borderRadius}px`,
                // Ensure font defaults
                fontFamily: config.fontFamily,
                color: config.colors.text,
                ...style
            }}
        >
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs font-bold uppercase tracking-wider" style={{ backgroundColor: headerBg }}>
                        <tr>
                            {columns.map((col, idx) => (
                                <th
                                    key={idx}
                                    className={`px-6 transition-colors ${density === 'compact' ? 'py-2' : 'py-3'}`}
                                    style={{ width: col.width, cursor: col.sortable ? 'pointer' : 'default' }}
                                    onClick={() => col.sortable && onSort && onSort(col.key as string)}
                                >
                                    <div className="flex items-center gap-1">
                                        {col.header}
                                        {sortDescriptor?.column === col.key && (
                                            sortDescriptor.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody style={{ borderColor: borderColor }}>
                        {data.map((item, rowIdx) => (
                            <tr
                                key={item.id}
                                className={`
                                    transition-colors
                                `}
                                style={{
                                    backgroundColor: striped && rowIdx % 2 === 1 ? stripeBg : 'transparent',
                                    borderBottom: `1px solid ${borderColor}`
                                }}
                                onMouseEnter={(e) => { if (hoverable) e.currentTarget.style.backgroundColor = headerBg }}
                                onMouseLeave={(e) => { if (hoverable) e.currentTarget.style.backgroundColor = (striped && rowIdx % 2 === 1 ? stripeBg : 'transparent') }}
                            >
                                {columns.map((col, colIdx) => (
                                    <td key={colIdx} className={`px-6 whitespace-nowrap ${density === 'compact' ? 'py-2' : 'py-4'}`}>
                                        {col.render ? col.render(item) : (item as any)[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {data.length === 0 && (
                <div className="p-8 text-center opacity-50 italic">
                    No data available
                </div>
            )}
        </div>
    );
}
