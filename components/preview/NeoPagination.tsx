import React from 'react';
import { TextureConfig } from '../../types';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface NeoPaginationProps {
    config: TextureConfig;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoPagination: React.FC<NeoPaginationProps> = ({
    config,
    currentPage,
    totalPages,
    onPageChange,
    className = '',
    style
}) => {
    const pages = [];
    if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        if (currentPage <= 4) {
            pages.push(1, 2, 3, 4, 5, '...', totalPages);
        } else if (currentPage >= totalPages - 3) {
            pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
        } else {
            pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
        }
    }

    // Reuse button logic for pagination items
    const defaultBtnStyle = getComponentStyles(config, config.buttonStyle, undefined, true);

    return (
        <div
            className={`flex items-center gap-2 ${className}`}
            style={{ fontFamily: config.fontFamily, color: config.colors.text, ...style }}
        >
            <button
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg transition-colors disabled:opacity-30"
                style={{
                    // Minimal basic button style
                    border: `1px solid ${hexToRgba(config.colors.text, 10)}`,
                }}
            >
                <ChevronLeft size={18} />
            </button>

            {pages.map((page, idx) => (
                <React.Fragment key={idx}>
                    {page === '...' ? (
                        <span className="px-2 opacity-50"><MoreHorizontal size={16} /></span>
                    ) : (
                        <button
                            onClick={() => onPageChange(page as number)}
                            className={`
                                min-w-[2rem] h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-all
                            `}
                            style={{
                                ...(currentPage === page ? {
                                    backgroundColor: config.colors.primary,
                                    color: config.colors.surface, // Assuming white text on primary usually
                                    boxShadow: config.shadowOffset > 0 ? `0 2px 4px ${hexToRgba(config.colors.primary, 40)}` : 'none',
                                    fontWeight: 'bold'
                                } : {
                                    backgroundColor: 'transparent',
                                    color: config.colors.text,
                                    border: '1px solid transparent'
                                })
                            }}
                            onMouseEnter={(e) => {
                                if (currentPage !== page) e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5);
                            }}
                            onMouseLeave={(e) => {
                                if (currentPage !== page) e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                        >
                            {page}
                        </button>
                    )}
                </React.Fragment>
            ))}

            <button
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg transition-colors disabled:opacity-30"
                style={{
                    border: `1px solid ${hexToRgba(config.colors.text, 10)}`,
                }}
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
};
