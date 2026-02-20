import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { Compass } from 'lucide-react';
import { NeoEmptyState } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const TourShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Product Tour"
            description="Onboarding walkthroughs."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Compass }]}
        >
            {(_, localConfig) => (
                <div className="flex justify-center p-8">
                    <InspectableItem component="NeoEmptyState" componentProps={{ title: 'Tour Component' }} config={config} label="Tour Placeholder">
                        <NeoEmptyState
                            config={localConfig}
                            title="Tour Component"
                            description="A step-by-step onboarding tour component is currently under development."
                            icon={<Compass size={48} />}
                        />
                    </InspectableItem>
                </div>
            )}
        </ShowcaseLayout>
    );
};
