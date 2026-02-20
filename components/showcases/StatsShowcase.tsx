import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoStatsCard } from '../NeoComponents';
import { Activity, DollarSign, Users, MousePointerClick } from 'lucide-react';
import { STATS_HANDOFF } from '../../data/handoff';
import { useDesign } from '../../context/DesignContext';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const StatsShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    const { setSelectedId } = useDesign();

    return (
        <ShowcaseLayout
            title="Stats Cards"
            description="Key metrics with trends and sparklines."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={STATS_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Activity }]}
        >
            {(_, localConfig) => (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-12 max-w-6xl mx-auto">

                    {/* 1. Standard Positive */}
                    <div className="space-y-4">
                        <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Total Revenue', trend: 20.1 }} config={config} label="Revenue Card">
                            <NeoStatsCard
                                config={localConfig}
                                id="stats-revenue"
                                onClick={() => isInspectorMode && setSelectedId('stats-revenue')}
                                title="Total Revenue"
                                value="$45,231.89"
                                trend={20.1}
                                icon={<DollarSign size={20} />}
                                sparklineData={[40, 30, 45, 50, 49, 60, 70, 91]}
                            />
                        </InspectableItem>
                    </div>

                    {/* 2. Standard Negative */}
                    <div className="space-y-4">
                        <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Active Users', trend: -4.3 }} config={config} label="Users Card">
                            <NeoStatsCard
                                config={localConfig}
                                id="stats-active-users"
                                onClick={() => isInspectorMode && setSelectedId('stats-active-users')}
                                title="Active Users"
                                value="2,350"
                                trend={-4.3}
                                icon={<Users size={20} />}
                                sparklineData={[80, 70, 60, 50, 40, 30, 40, 35]}
                            />
                        </InspectableItem>
                    </div>

                    {/* 3. No Trend */}
                    <div className="space-y-4">
                        <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Total Clicks' }} config={config} label="Simple Card">
                            <NeoStatsCard
                                config={localConfig}
                                id="stats-clicks"
                                onClick={() => isInspectorMode && setSelectedId('stats-clicks')}
                                title="Total Clicks"
                                value="1M+"
                                icon={<MousePointerClick size={20} />}
                            />
                        </InspectableItem>
                    </div>

                </div>
            )}
        </ShowcaseLayout>
    );
};
