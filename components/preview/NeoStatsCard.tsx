import React, { useEffect, useState } from 'react';
import { TextureConfig } from '../../types';
import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp, TrendingDown } from 'lucide-react';
import { NeoCard } from './NeoCard';
import { hexToRgba } from './utils';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface NeoStatsCardProps {
    config: TextureConfig;
    title: string;
    value: string;
    trend?: number; // percentage
    trendLabel?: string;
    icon?: React.ReactNode;
    sparklineData?: number[];
    className?: string;
    variant?: 'surface' | 'glass' | 'outline';
    id?: string;
    onClick?: () => void;
}

export const NeoStatsCard: React.FC<NeoStatsCardProps> = ({
    config,
    title,
    value,
    trend,
    trendLabel = 'vs last month',
    icon,
    sparklineData,
    className = '',
    variant = 'surface',
    id,
    onClick
}) => {
    // --- PHYSICS: ODOMETER ---
    const odometerPhysics = config.physics?.stats || { odometer: 0 };
    const useOdometer = odometerPhysics.odometer > 0;

    // Extract numeric part for animation
    const numericValue = parseFloat(value.replace(/[^0-9.\-]/g, '')) || 0;
    const prefix = value.match(/^[^0-9.\-]*/)?.[0] || '';
    const suffix = value.match(/[^0-9.\-]*$/)?.[0] || '';

    const motionVal = useMotionValue(0);
    const springVal = useSpring(motionVal, { stiffness: 100, damping: 30 });
    const [displayValue, setDisplayValue] = useState(useOdometer ? `${prefix}0${suffix}` : value);

    useEffect(() => {
        if (useOdometer) {
            motionVal.set(numericValue);
            const unsubscribe = springVal.on('change', (latest: number) => {
                // Format to match original precision
                const hasDecimal = value.includes('.');
                const formatted = hasDecimal ? latest.toFixed(1) : Math.round(latest).toString();
                setDisplayValue(`${prefix}${formatted}${suffix}`);
            });
            return () => unsubscribe();
        }
    }, [numericValue, useOdometer]);

    // Dynamic trend colors
    const isPositive = trend && trend > 0;
    const isNegative = trend && trend < 0;

    const trendColor = isPositive ? '#16a34a' : (isNegative ? '#ef4444' : config.colors.text);
    const TrendIcon = isPositive ? ArrowUpRight : (isNegative ? ArrowDownRight : Minus);
    const bgTrend = isPositive ? hexToRgba('#16a34a', 15) : (isNegative ? hexToRgba('#ef4444', 15) : hexToRgba(config.colors.text, 5));

    const renderSparkline = () => {
        if (!sparklineData || sparklineData.length < 2) return null;

        const max = Math.max(...sparklineData);
        const min = Math.min(...sparklineData);
        const range = max - min || 1;

        const points = sparklineData.map((val, i) => {
            const x = (i / (sparklineData.length - 1)) * 100;
            const y = 100 - ((val - min) / range) * 100;
            return `${x},${y}`;
        }).join(' ');

        return (
            <div className="h-12 w-24 ml-auto opacity-70">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                    <polyline
                        points={points}
                        fill="none"
                        stroke={isNegative ? '#ef4444' : config.colors.primary}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
        );
    };

    return (
        <NeoCard
            config={config}
            variant={variant}
            className={`p-6 flex flex-col justify-between h-full ${className} ${onClick ? 'cursor-pointer' : ''}`}
            onClick={onClick}
            id={id}
        >
            <div>
                <div className="flex items-start justify-between mb-4">
                    <span className="text-sm font-bold opacity-60 uppercase tracking-wider">{title}</span>
                    {icon && (
                        <div
                            className="p-2 rounded-lg border"
                            style={{
                                backgroundColor: hexToRgba(config.colors.text, 5),
                                borderColor: hexToRgba(config.colors.text, 10),
                                color: config.colors.text
                            }}
                        >
                            {icon}
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2 mb-1">
                        <motion.h3
                            className="text-4xl font-black tracking-tight"
                            style={{ color: config.colors.text }}
                            initial={useOdometer ? { opacity: 0, y: 10 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        >
                            {useOdometer ? displayValue : value}
                        </motion.h3>
                    </div>
                    {renderSparkline()}
                </div>
            </div>

            {trend !== undefined && (
                <div
                    className="flex items-center gap-2 text-sm mt-4 pt-4 border-t"
                    style={{ borderColor: hexToRgba(config.colors.text, 10) }}
                >
                    <span
                        className="flex items-center font-bold px-2 py-1 rounded-md border"
                        style={{ color: trendColor, backgroundColor: bgTrend, borderColor: hexToRgba(trendColor, 20) }}
                    >
                        <TrendIcon size={14} className="mr-1" />
                        {Math.abs(trend)}%
                    </span>
                    <span className="opacity-50 text-xs font-semibold">{trendLabel}</span>
                </div>
            )}
        </NeoCard>
    );
};
