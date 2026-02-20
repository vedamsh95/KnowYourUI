import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles, hexToRgba } from './utils';
import { motion } from 'framer-motion';

interface ChartData {
    label: string;
    value: number;
    color?: string;
}

interface NeoChartProps {
    config: TextureConfig;
    type: 'bar' | 'line' | 'pie' | 'area';
    data: ChartData[];
    height?: number;
    className?: string;
    showLegend?: boolean;
    showTooltip?: boolean;
    showGrid?: boolean;
    isLoading?: boolean;
}

export const NeoChart: React.FC<NeoChartProps> = ({
    config,
    type,
    data,
    height = 200,
    className = '',
    showLegend = true,
    showTooltip = true,
    showGrid = true,
    isLoading = false
}) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Color Palette generator - Now STRICTLY System Based
    const getPalette = (index: number) => {
        const primary = config.colors.primary;
        const secondary = config.colors.secondary;
        const text = config.colors.text;

        // Generate a palette that ALWAYS matches the theme
        const palette = [
            primary,
            secondary,
            hexToRgba(primary, 70),
            hexToRgba(secondary, 70),
            hexToRgba(primary, 40),
            hexToRgba(secondary, 40),
            hexToRgba(text, 50),
            hexToRgba(text, 30)
        ];
        return palette[index % palette.length];
    };

    const containerStyle = getComponentStyles(config, config.cardStyle, config.colors.surface, false);
    const textColor = config.colors.text;

    if (isLoading) {
        return (
            <div
                className={`w-full flex items-center justify-center animate-pulse rounded-lg border border-current/10 ${className}`}
                style={{ height, ...containerStyle, opacity: 0.7 }}
            >
                <span className="font-bold opacity-30">Loading Chart...</span>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div
                className={`w-full flex items-center justify-center rounded-lg border-2 border-dashed border-current/20 ${className}`}
                style={{
                    height,
                    color: config.colors.text,
                    fontFamily: config.fontFamily
                }}
            >
                <span className="font-bold opacity-30">No Data</span>
            </div>
        );
    }

    // Safeguard against 0 or negative max values to prevent rendering issues
    const maxValue = Math.max(...data.map(d => d.value)) || 100;

    // --- RENDERERS ---

    // --- PHYSICS: MORPH ---
    const morphPhysics = config.physics?.charts || { morph: 0 };
    const useMorph = morphPhysics.morph > 0;

    const renderBarChart = () => (
        <div className="flex items-end justify-between w-full h-full gap-2 pt-4 pb-6 px-2">
            {data.map((item, i) => {
                const heightPct = Math.max((item.value / maxValue) * 100, 2);
                return (
                    <motion.div
                        key={i}
                        className="relative flex-1 group flex flex-col justify-end items-center h-full"
                        onMouseEnter={() => setHoveredIndex(i)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        initial={useMorph ? { opacity: 0, y: 10 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: useMorph ? i * 0.08 : 0, duration: 0.3 }}
                    >
                        {/* Tooltip */}
                        {showTooltip && hoveredIndex === i && (
                            <motion.div
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute bottom-full mb-2 text-xs font-bold px-2 py-1 rounded whitespace-nowrap z-10 shadow-lg"
                                style={{
                                    backgroundColor: config.colors.text,
                                    color: config.colors.surface,
                                    borderRadius: config.borderRadius
                                }}
                            >
                                {item.label}: {item.value}
                            </motion.div>
                        )}
                        {/* Bar - Morph Animation */}
                        <motion.div
                            className="w-full hover:opacity-80 transition-colors"
                            initial={useMorph ? { height: '0%' } : false}
                            animate={{ height: `${heightPct}%` }}
                            transition={useMorph ? {
                                type: 'spring',
                                stiffness: 200,
                                damping: 20,
                                delay: i * 0.1
                            } : { duration: 0 }}
                            whileHover={{ scaleX: 1.05 }}
                            style={{
                                backgroundColor: item.color || getPalette(i),
                                borderRadius: `${config.borderRadius}px ${config.borderRadius}px 0 0`,
                                border: config.designSystem === 'neumorphism' ? `2px solid ${config.colors.text}` : 'none',
                                borderBottom: 'none',
                                boxShadow: config.designSystem === 'neumorphism'
                                    ? `inset 2px 2px 5px ${hexToRgba(config.colors.text, 20)}`
                                    : 'none'
                            }}
                        />
                        {/* Label */}
                        <span
                            className="text-[10px] font-bold mt-1 opacity-50 truncate w-full text-center absolute -bottom-5"
                            style={{ color: textColor }}
                        >
                            {item.label}
                        </span>
                    </motion.div>
                );
            })}
        </div>
    );

    const renderLineChart = (isArea = false) => {
        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = 100 - ((d.value / maxValue) * 100);
            return `${x},${y}`;
        }).join(' ');

        const areaPoints = `0,100 ${points} 100,100`;

        return (
            <div className="relative w-full h-full pt-4 pb-6 px-2">
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    {showGrid && [0, 25, 50, 75, 100].map(p => (
                        <line
                            key={p}
                            x1="0" y1={p}
                            x2="100" y2={p}
                            stroke={textColor}
                            strokeWidth="0.1"
                            strokeOpacity="0.1"
                        />
                    ))}

                    {/* Area Fill */}
                    {isArea && (
                        <polygon
                            points={areaPoints}
                            fill={config.colors.primary}
                            fillOpacity="0.2"
                            stroke="none"
                        />
                    )}

                    {/* Line */}
                    <polyline
                        points={points}
                        fill="none"
                        stroke={config.colors.primary}
                        strokeWidth="1"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                    />

                    {/* Dots */}
                    {data.map((d, i) => {
                        const x = (i / (data.length - 1)) * 100;
                        const y = 100 - ((d.value / maxValue) * 100);
                        return (
                            <circle
                                key={i}
                                cx={x}
                                cy={y}
                                r="2"
                                fill={config.colors.surface}
                                stroke={config.colors.primary}
                                strokeWidth="0.5"
                                className="hover:r-4 transition-all cursor-pointer"
                                vectorEffect="non-scaling-stroke"
                                onMouseEnter={() => setHoveredIndex(i)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <title>{d.label}: {d.value}</title>
                            </circle>
                        );
                    })}
                </svg>
                {/* X-Axis Labels */}
                <div className="flex justify-between mt-2 px-2">
                    {data.map((d, i) => (
                        <span key={i} className="text-[10px] font-bold opacity-50" style={{ color: config.colors.text }}>{d.label}</span>
                    ))}
                </div>
            </div>
        );
    };

    const renderPieChart = () => {
        const total = data.reduce((sum, d) => sum + d.value, 0);
        let cumulativePercent = 0;

        const segments = data.map((d, i) => {
            const start = cumulativePercent;
            const percent = (d.value / total) * 100;
            cumulativePercent += percent;
            return { ...d, start, percent, color: d.color || getPalette(i) };
        });

        const conicGradient = segments.map(s =>
            `${s.color} ${s.start}% ${s.start + s.percent}%`
        ).join(', ');

        return (
            <div className="flex items-center justify-center w-full h-full gap-8">
                {/* Pie */}
                <div
                    className="rounded-full"
                    style={{
                        width: height * 0.8,
                        height: height * 0.8,
                        background: `conic-gradient(${conicGradient})`,
                        border: config.designSystem === 'neumorphism' ? `4px solid ${config.colors.text}` : 'none',
                        boxShadow: config.designSystem === 'neumorphism' ? `4px 4px 0px ${config.colors.text}` : '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                />

                {/* Legend */}
                {showLegend && (
                    <div className="flex flex-col gap-2">
                        {segments.map((s, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{
                                        backgroundColor: s.color,
                                    }}
                                />
                                <span className="text-xs font-bold" style={{ color: config.colors.text }}>
                                    {s.label} ({Math.round(s.percent)}%)
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div
            className={`p-4 ${className}`}
            style={{
                ...containerStyle,
                fontFamily: config.fontFamily
            }}
        >
            {renderChart()}
        </div>
    );

    function renderChart() {
        switch (type) {
            case 'bar': return renderBarChart();
            case 'line': return renderLineChart();
            case 'area': return renderLineChart(true);
            case 'pie': return renderPieChart();
            default: return renderBarChart();
        }
    }
};
