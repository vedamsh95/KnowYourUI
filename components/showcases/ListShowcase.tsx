import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoList, NeoBadge } from '../NeoComponents';
import { CheckSquare, Bell, User } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface ListShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ListShowcase: React.FC<ListShowcaseProps> = ({ config }) => {
    const items = [
        { id: '1', title: 'Account Settings', subtitle: 'Manage profile' },
        { id: '2', title: 'Notifications', subtitle: 'Alert preferences' },
    ];

    const actionItems = [
        { id: '1', title: 'Review PR', icon: <CheckSquare size={16} />, meta: <NeoBadge config={config} variant="brand" size="s">New</NeoBadge> },
        { id: '2', title: 'Update', icon: <Bell size={16} />, meta: '2m' },
    ];

    return (
        <MatrixLayout
            title="Lists"
            description="Organized content groups with actionable items."
            columns={['Simple', 'With Icon', 'With Meta', 'Interactive']}
            rows={['Comfortable', 'Compact']}
        >
            {/* Comfortable Row */}
            <div className="grid grid-cols-4 gap-4 items-start justify-items-center w-full">
                <InspectableItem component="NeoList" componentProps={{ density: 'comfortable' }} config={config} label="Simple Comfortable">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} items={items} density="comfortable" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ density: 'comfortable' }} config={config} label="Icon Comfortable">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} items={[...items].map(i => ({ ...i, icon: <User size={16} /> }))} density="comfortable" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ variant: 'action', density: 'comfortable' }} config={config} label="Action Comfortable">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} variant="action" items={actionItems} density="comfortable" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ density: 'comfortable' }} config={config} label="Interactive Comfortable">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden transition-colors hover:border-blue-500/50">
                        <NeoList config={config} items={items} density="comfortable" className="cursor-pointer" />
                    </div>
                </InspectableItem>
            </div>

            {/* Compact Row */}
            <div className="grid grid-cols-4 gap-4 items-start justify-items-center w-full">
                <InspectableItem component="NeoList" componentProps={{ density: 'compact' }} config={config} label="Simple Compact">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} items={items} density="compact" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ density: 'compact' }} config={config} label="Icon Compact">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} items={[...items].map(i => ({ ...i, icon: <User size={16} /> }))} density="compact" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ variant: 'action', density: 'compact' }} config={config} label="Action Compact">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                        <NeoList config={config} variant="action" items={actionItems} density="compact" />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoList" componentProps={{ density: 'compact' }} config={config} label="Interactive Compact">
                    <div className="w-full bg-white/5 border border-white/10 rounded-lg overflow-hidden transition-colors hover:border-blue-500/50">
                        <NeoList config={config} items={items} density="compact" className="cursor-pointer" />
                    </div>
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
