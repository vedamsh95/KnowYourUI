import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoDatePicker } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const DatePickerShowcase: React.FC<Props> = ({ config }) => {
    const [date, setDate] = useState<Date>(new Date());
    const [range, setRange] = useState<{ start: Date | null, end: Date | null }>({
        start: new Date(),
        end: new Date(new Date().setDate(new Date().getDate() + 5))
    });
    const [dateTime, setDateTime] = useState<Date>(new Date());
    const [shortcutDate, setShortcutDate] = useState<Date>(new Date());

    return (
        <MatrixLayout
            title="Date Picker"
            description="Calendar variants for time selection."
            variant="grid"
            className="grid-cols-1 md:grid-cols-2"
        >
            {/* 1. Single Date */}
            <InspectableItem component="NeoDatePicker" componentProps={{ label: 'Standard Picker' }} config={config} label="Single Date">
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Single Date</h3>
                    <NeoDatePicker
                        config={config}
                        value={date}
                        onChange={setDate}
                        label="Standard Picker"
                    />
                </div>
            </InspectableItem>

            {/* 2. Date Range */}
            <InspectableItem component="NeoDatePicker" componentProps={{ mode: 'range', label: 'Range Selection' }} config={config} label="Date Range">
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Date Range</h3>
                    <NeoDatePicker
                        config={config}
                        value={range}
                        onChange={setRange}
                        mode="range"
                        label="Range Selection"
                    />
                </div>
            </InspectableItem>

            {/* 3. Date Time */}
            <InspectableItem component="NeoDatePicker" componentProps={{ mode: 'datetime', label: 'With Time Picker' }} config={config} label="Date Time">
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Date + Time</h3>
                    <NeoDatePicker
                        config={config}
                        value={dateTime}
                        onChange={setDateTime}
                        mode="datetime"
                        label="With Time Picker"
                    />
                </div>
            </InspectableItem>

            {/* 4. With Shortcuts */}
            <InspectableItem component="NeoDatePicker" componentProps={{ showShortcuts: true, label: 'With Shortcuts' }} config={config} label="Smart Picker">
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Smart Picker</h3>
                    <NeoDatePicker
                        config={config}
                        value={shortcutDate}
                        onChange={setShortcutDate}
                        showShortcuts
                        label="With Shortcuts"
                    />
                </div>
            </InspectableItem>

        </MatrixLayout>
    );
};
