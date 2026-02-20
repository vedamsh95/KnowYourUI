import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, CalendarDays } from 'lucide-react';
import { NeoPopover } from './NeoPopover';
import { daysInMonth, startDayOfMonth, getMonthName, isSameDay, addDays, isWeekend, formatDate, subDays } from '../../utils/dateUtils';
import { getComponentStyles, hexToRgba } from './utils';

interface DateRange {
    start: Date | null;
    end: Date | null;
}

interface NeoDatePickerProps {
    config: TextureConfig;
    value?: Date | DateRange;
    onChange?: (date: any) => void;
    mode?: 'single' | 'range' | 'datetime';
    minDate?: Date;
    maxDate?: Date;
    showShortcuts?: boolean;
    className?: string;
    label?: string;
}

export const NeoDatePicker: React.FC<NeoDatePickerProps> = ({
    config,
    value,
    onChange,
    mode = 'single',
    minDate,
    maxDate,
    showShortcuts = false,
    className = '',
    label
}) => {
    // Internal state for view navigation (current month/year being viewed)
    const initialViewDate = value instanceof Date ? value : (value as DateRange)?.start || new Date();
    const [viewDate, setViewDate] = useState<Date>(initialViewDate);

    // Time state
    const [time, setTime] = useState({
        hours: initialViewDate.getHours(),
        minutes: initialViewDate.getMinutes()
    });

    const changeMonth = (offset: number) => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
    };

    const isDateDisabled = (date: Date) => {
        if (minDate && date < minDate) return true;
        if (maxDate && date > maxDate) return true;
        // Example: Disable weekends hardcoded for now, or could be a prop
        // if (isWeekend(date)) return true; 
        return false;
    };

    const handleDateClick = (day: number) => {
        const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day, time.hours, time.minutes);

        if (isDateDisabled(selectedDate)) return;

        if (mode === 'range') {
            const currentRange = (value as DateRange) || { start: null, end: null };
            let newRange: DateRange = { ...currentRange };

            if (!currentRange.start || (currentRange.start && currentRange.end)) {
                // Start a new range
                newRange = { start: selectedDate, end: null };
            } else {
                // Complete the range
                if (selectedDate < currentRange.start) {
                    newRange = { start: selectedDate, end: currentRange.start };
                } else {
                    newRange = { start: currentRange.start, end: selectedDate };
                }
            }
            if (onChange) onChange(newRange);
        } else {
            // Single or Datetime
            if (onChange) onChange(selectedDate);
        }
    };

    const handleTimeChange = (type: 'hours' | 'minutes', val: number) => {
        let newTime = { ...time, [type]: val };
        setTime(newTime);

        if (mode === 'datetime' && value instanceof Date) {
            const newDate = new Date(value);
            newDate.setHours(newTime.hours);
            newDate.setMinutes(newTime.minutes);
            if (onChange) onChange(newDate);
        }
    };

    const handleShortcut = (days: number) => {
        const target = subDays(new Date(), days === 0 ? 0 : days); // 0 = Today
        if (onChange) onChange(target);
        setViewDate(target);
    };

    // Render Logic
    const renderCalendarDays = () => {
        const totalDays = daysInMonth(viewDate.getMonth(), viewDate.getFullYear());
        const start = startDayOfMonth(viewDate.getMonth(), viewDate.getFullYear());
        const days = [];

        // Empty slots
        for (let i = 0; i < start; i++) {
            days.push(<div key={`empty-${i}`} className="w-8 h-8" />);
        }

        // Days
        for (let i = 1; i <= totalDays; i++) {
            const currentDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), i);
            const isDisabled = isDateDisabled(currentDate);

            let isSelected = false;
            let isInRange = false;

            if (mode === 'range') {
                const range = value as DateRange;
                if (range?.start && isSameDay(range.start, currentDate)) isSelected = true;
                if (range?.end && isSameDay(range.end, currentDate)) isSelected = true;
                if (range?.start && range?.end && currentDate > range.start && currentDate < range.end) isInRange = true;
            } else {
                if (value instanceof Date && isSameDay(value, currentDate)) isSelected = true;
            }

            days.push(
                <button
                    key={i}
                    onClick={() => handleDateClick(i)}
                    disabled={isDisabled}
                    className={`
                        w-8 h-8 text-sm flex items-center justify-center transition-all font-medium relative z-10
                        ${isInRange ? 'rounded-none' : 'rounded-lg'}
                        ${isDisabled ? 'opacity-20 cursor-not-allowed' : ''}
                        ${!isSelected && !isInRange && !isDisabled ? 'hover:scale-110 active:scale-95' : ''}
                    `}
                    style={{
                        backgroundColor: isSelected ? config.colors.primary : isInRange ? hexToRgba(config.colors.primary, 20) : 'transparent',
                        color: isSelected ? config.colors.surface : config.colors.text,
                        fontWeight: isSelected ? 'bold' : 'normal',
                        boxShadow: isSelected && config.shadowOffset > 0 ? `0 2px 4px ${hexToRgba(config.colors.primary, 40)}` : 'none',
                    }}
                    onMouseEnter={(e) => {
                        if (!isSelected && !isInRange && !isDisabled) e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5);
                    }}
                    onMouseLeave={(e) => {
                        if (!isSelected && !isInRange && !isDisabled) e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                    {i}
                </button>
            );
        }
        return days;
    };

    const getDisplayValue = () => {
        if (!value) return mode === 'range' ? 'Select range' : 'Pick a date';

        if (mode === 'range') {
            const r = value as DateRange;
            if (!r.start) return 'Select range';
            return `${formatDate(r.start)} - ${r.end ? formatDate(r.end) : '...'}`;
        }

        const d = value as Date;
        return mode === 'datetime'
            ? `${formatDate(d)} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
            : formatDate(d);
    };

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <NeoPopover
            config={config}
            className={className}
            trigger={
                <div className="flex flex-col gap-1">
                    {label && <label className="text-xs font-bold uppercase opacity-70" style={{ color: config.colors.text }}>{label}</label>}
                    <div
                        className="flex items-center gap-2 px-4 py-3 rounded-lg cursor-pointer transition-all"
                        style={{
                            border: `1px solid ${hexToRgba(config.colors.text, 20)}`,
                            backgroundColor: config.colors.surface,
                            color: config.colors.text,
                            boxShadow: config.shadowOffset > 0 ? config.colors.shadow : 'none'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = hexToRgba(config.colors.text, 40)}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = hexToRgba(config.colors.text, 20)}
                    >
                        {mode === 'datetime' ? <Clock size={18} /> : <CalendarIcon size={18} />}
                        <span className="text-sm font-bold flex-1">
                            {getDisplayValue()}
                        </span>
                    </div>
                </div>
            }
            content={
                <div
                    className="p-4 w-[320px] select-none"
                    style={{
                        ...systemStyles,
                        color: config.colors.text,
                        fontFamily: config.fontFamily
                    }}
                >
                    <div className="flex gap-4">
                        {/* Shortcuts Sidebar */}
                        {showShortcuts && mode === 'single' && (
                            <div className="flex flex-col gap-2 border-r pr-4 w-32" style={{ borderColor: hexToRgba(config.colors.text, 10) }}>
                                <span className="text-xs font-black uppercase opacity-40 mb-2">Quick Pick</span>
                                <button onClick={() => handleShortcut(0)} className="text-left text-sm font-medium hover:underline" style={{ color: config.colors.primary }}>Today</button>
                                <button onClick={() => handleShortcut(1)} className="text-left text-sm font-medium hover:underline" style={{ color: config.colors.primary }}>Yesterday</button>
                                <button onClick={() => handleShortcut(7)} className="text-left text-sm font-medium hover:underline" style={{ color: config.colors.primary }}>Last 7 Days</button>
                                <button onClick={() => handleShortcut(30)} className="text-left text-sm font-medium hover:underline" style={{ color: config.colors.primary }}>Last 30 Days</button>
                            </div>
                        )}

                        <div className="flex-1">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-4">
                                <button onClick={() => changeMonth(-1)} className="p-1 rounded hover:bg-black/5" style={{ color: config.colors.text }}><ChevronLeft size={16} /></button>
                                <span className="font-black text-sm uppercase tracking-wider">{getMonthName(viewDate.getMonth())} {viewDate.getFullYear()}</span>
                                <button onClick={() => changeMonth(1)} className="p-1 rounded hover:bg-black/5" style={{ color: config.colors.text }}><ChevronRight size={16} /></button>
                            </div>

                            {/* Weekdays */}
                            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                                    <span key={d} className="text-[10px] font-black opacity-40 uppercase">{d}</span>
                                ))}
                            </div>

                            {/* Calendar Days */}
                            <div className="grid grid-cols-7 gap-1 place-items-center mb-4">
                                {renderCalendarDays()}
                            </div>

                            {/* Time Picker */}
                            {mode === 'datetime' && (
                                <div className="border-t pt-4 flex items-center justify-between" style={{ borderColor: hexToRgba(config.colors.text, 10), borderStyle: 'dashed' }}>
                                    <div className="flex items-center gap-2">
                                        <Clock size={14} className="opacity-50" />
                                        <span className="text-xs font-bold uppercase">Time</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <input
                                            type="number"
                                            min="0" max="23"
                                            value={time.hours}
                                            onChange={(e) => handleTimeChange('hours', parseInt(e.target.value))}
                                            className="w-10 p-1 border rounded text-center font-mono text-sm"
                                            style={{ backgroundColor: 'transparent', borderColor: hexToRgba(config.colors.text, 20), color: config.colors.text }}
                                        />
                                        <span className="font-black">:</span>
                                        <input
                                            type="number"
                                            min="0" max="59"
                                            value={time.minutes}
                                            onChange={(e) => handleTimeChange('minutes', parseInt(e.target.value))}
                                            className="w-10 p-1 border rounded text-center font-mono text-sm"
                                            style={{ backgroundColor: 'transparent', borderColor: hexToRgba(config.colors.text, 20), color: config.colors.text }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            }
        />
    );
};
