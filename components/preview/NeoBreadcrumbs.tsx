import React from 'react';
import { TextureConfig } from '../../types';
import { ChevronRight, Home } from 'lucide-react';
import { hexToRgba } from './utils';

interface BreadcrumbItem {
    label: string;
    href?: string;
    icon?: React.ReactNode;
}

interface NeoBreadcrumbsProps {
    config: TextureConfig;
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
    className?: string;
}

export const NeoBreadcrumbs: React.FC<NeoBreadcrumbsProps> = ({
    config,
    items,
    separator = <ChevronRight size={14} />,
    className = ''
}) => {
    return (
        <nav
            className={`flex items-center text-sm ${className}`}
            style={{
                fontFamily: config.fontFamily,
                color: config.colors.text
            }}
        >
            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                    <React.Fragment key={index}>
                        <div
                            className={`flex items-center gap-1 ${isLast ? 'font-bold' : 'transition-opacity opacity-70 hover:opacity-100'}`}
                            style={{ color: config.colors.text }}
                        >
                            {item.icon}
                            {item.href && !isLast ? (
                                <a href={item.href} onClick={e => e.preventDefault()}>{item.label}</a>
                            ) : (
                                <span>{item.label}</span>
                            )}
                        </div>

                        {!isLast && (
                            <span className="mx-2" style={{ color: hexToRgba(config.colors.text, 30) }}>
                                {separator}
                            </span>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
