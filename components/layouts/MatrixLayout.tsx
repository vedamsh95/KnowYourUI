import React from 'react';

interface MatrixLayoutProps {
    title: string;
    description?: string;
    columns?: string[];
    rows?: string[];
    variant?: 'matrix' | 'stack' | 'grid'; // matrix = row labels + grid, stack = full width, grid = simple grid
    className?: string; // For grid-cols override
    children: React.ReactNode;
}

export const MatrixLayout: React.FC<MatrixLayoutProps> = ({
    title,
    description,
    columns = [],
    rows = [],
    variant = 'matrix',
    className = '',
    children
}) => {
    return (
        <div className="w-full max-w-7xl mx-auto p-8 animate-in fade-in duration-500">

            {/* Header */}
            <div className="mb-12 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                    <span className="material-symbols-outlined font-bold text-xl">{title[0]}</span>
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
                    {description && <p className="text-slate-400 text-sm mt-1">{description}</p>}
                </div>
            </div>

            {/* MATRIX VARIANT (Standard) */}
            {variant === 'matrix' && (
                <div className="grid gap-x-8 gap-y-12 items-start" style={{ gridTemplateColumns: `120px 1fr` }}>

                    {/* Header Row: Spacer + Column Headers */}
                    {columns.length > 0 && (
                        <>
                            <div className="hidden md:block"></div> {/* Spacer for corner */}
                            <div className="grid gap-4 pb-4 border-b border-white/10" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
                                {columns.map(header => (
                                    <div key={header} className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        {header}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {/* Rows: Label + Content */}
                    {React.Children.map(children, (child, i) => {
                        const label = rows[i];
                        return (
                            <React.Fragment key={i}>
                                {/* Row Label */}
                                <div className="hidden md:flex justify-end pt-4 sticky top-20 self-start">
                                    <span className="text-sm font-medium text-slate-400 text-right">{label}</span>
                                </div>

                                {/* Row Content */}
                                <div className="w-full min-w-0">
                                    {child}
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
            )}

            {/* STACK VARIANT (Full Width - Nav, Tables) */}
            {variant === 'stack' && (
                <div className="flex flex-col gap-12">
                    {children}
                </div>
            )}

            {/* GRID VARIANT (Cards, Simple Lists) */}
            {variant === 'grid' && (
                <div className={`grid gap-8 ${className}`}>
                    {children}
                </div>
            )}
        </div>
    );
};
