import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { FileText } from 'lucide-react';
import { NeoEmptyState } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const EmptyStateShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Empty States"
            description="Placeholder views for missing data."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: FileText }]}
        >
            {(_, localConfig) => (
                <div className="flex justify-center p-8">
                    <InspectableItem component="NeoEmptyState" componentProps={{ title: 'No Notifications', description: 'You are all caught up!' }} config={config} label="Empty State">
                        <NeoEmptyState
                            config={localConfig}
                            title="No Notifications"
                            description="You are all caught up! Check back later for updates."
                            icon={<FileText size={32} />}
                            actionLabel="Refresh"
                            onAction={() => { }}
                        />
                    </InspectableItem>
                </div>
            )}
        </ShowcaseLayout>
    );
};
