import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { Share2 } from 'lucide-react';
import { NeoShare } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ShareShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Share"
            description="Social sharing actions."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Share2 }]}
        >
            {(_, localConfig) => (
                <div className="flex flex-col items-center justify-center p-12 gap-8">
                    <InspectableItem component="NeoShare" componentProps={{}} config={config} label="Share">
                        <NeoShare config={localConfig} />
                    </InspectableItem>
                </div>
            )}
        </ShowcaseLayout>
    );
};
