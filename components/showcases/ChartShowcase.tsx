import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { BarChart3, PieChart, Activity, TrendingUp } from 'lucide-react';
import { NeoChart } from '../NeoComponents';
import { ComponentWrapper } from '../ComponentWrapper';
import { CHART_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

const SAMPLE_DATA = [
    { label: 'Jan', value: 400 },
    { label: 'Feb', value: 300 },
    { label: 'Mar', value: 600 },
    { label: 'Apr', value: 800 },
    { label: 'May', value: 500 },
];

const PIE_DATA = [
    { label: 'Desktop', value: 45 },
    { label: 'Mobile', value: 35 },
    { label: 'Tablet', value: 20 },
];

export const ChartShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Charts"
            description="Visual data representation."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={CHART_HANDOFF}
            onBack={onBack}
            controls={[
                {
                    type: 'select',
                    key: 'chartType',
                    label: 'Type',
                    options: ['bar', 'line', 'area', 'pie'],
                    defaultValue: 'bar'
                },
                {
                    type: 'toggle',
                    key: 'chartLegend',
                    label: 'Legend',
                    defaultValue: true
                },
                {
                    type: 'toggle',
                    key: 'chartGrid',
                    label: 'Grid',
                    defaultValue: true
                },
                {
                    type: 'toggle',
                    key: 'chartLoading',
                    label: 'Loading',
                    defaultValue: false
                }
            ]}
            tabs={[
                { id: 'all', label: 'All Charts', icon: BarChart3 }
            ]}
        >
            {(_, localConfig) => (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 max-w-6xl mx-auto">

                    {/* 1. Bar Chart */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'bar' }} config={config} label="Bar Chart">
                            <NeoChart
                                config={localConfig}
                                type={localConfig.chartType as any || 'bar'}
                                data={localConfig.chartType === 'pie' ? PIE_DATA : SAMPLE_DATA}
                                height={240}
                                showLegend={localConfig.chartLegend ?? true}
                                showGrid={localConfig.chartGrid ?? true}
                                isLoading={localConfig.chartLoading ?? false}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Standard Bar Chart with tooltips.</p>
                    </div>

                    {/* 2. Line Chart */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'line' }} config={config} label="Line Chart">
                            <NeoChart
                                config={localConfig}
                                type="line"
                                data={SAMPLE_DATA}
                                height={240}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Line Chart with point interactions.</p>
                    </div>

                    {/* 3. Area Chart */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'area' }} config={config} label="Area Chart">
                            <NeoChart
                                config={localConfig}
                                type="area"
                                data={SAMPLE_DATA}
                                height={240}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Filled Area Chart.</p>
                    </div>

                    {/* 4. Pie Chart */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'pie' }} config={config} label="Pie Chart">
                            <NeoChart
                                config={localConfig}
                                type="pie"
                                data={PIE_DATA}
                                height={240}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Pie Chart with Legend.</p>
                    </div>

                    {/* 5. Loading State */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'bar', isLoading: true }} config={config} label="Loading State">
                            <NeoChart
                                config={localConfig}
                                type="bar"
                                data={[]}
                                isLoading={true}
                                height={150}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Skeleton loading state.</p>
                    </div>

                    {/* 6. No Data State */}
                    <div className="space-y-2">
                        <InspectableItem component="NeoChart" componentProps={{ type: 'bar' }} config={config} label="No Data State">
                            <NeoChart
                                config={localConfig}
                                type="bar"
                                data={[]}
                                height={150}
                            />
                        </InspectableItem>
                        <p className="text-xs opacity-50">Empty data handling.</p>
                    </div>

                </div>
            )}
        </ShowcaseLayout>
    );
};
