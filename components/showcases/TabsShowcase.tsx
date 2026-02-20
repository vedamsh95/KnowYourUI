import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoTabs } from '../NeoComponents';
import { Layers } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface TabsShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const TabsShowcase: React.FC<TabsShowcaseProps> = ({ config, isInspectorMode, onBack }) => {

    const DEMO_ITEMS = [
        { value: 'account', label: 'Account', content: <div className="p-4 opacity-50">Account Settings Content</div> },
        { value: 'password', label: 'Password', content: <div className="p-4 opacity-50">Password Change Form</div> },
        { value: 'billing', label: 'Billing', content: <div className="p-4 opacity-50">Billing History</div> },
    ];

    return (
        <ShowcaseLayout
            title="Tabs"
            description="Organize content into separate views."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[
                {
                    type: 'select',
                    key: 'tabVariant',
                    label: 'Variant',
                    options: ['underline', 'pills', 'segmented']
                }
            ]}
            tabs={[
                { id: 'variants', label: 'Variants', icon: Layers },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-12 border-2 border-dashed border-current/20 rounded-xl flex items-center justify-center min-h-[300px]">
                        <InspectableItem component="NeoTabs" componentProps={{ variant: localConfig.tabVariant || 'underline' }} config={config} label="Tabs">
                            <NeoTabs
                                config={localConfig}
                                items={DEMO_ITEMS}
                                variant={localConfig.tabVariant as any || 'underline'}
                            />
                        </InspectableItem>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
