import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { Calendar as CalendarIcon } from 'lucide-react';
import { NeoEmptyState } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const CalendarShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Calendar"
            description="Full-sized event scheduling."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: CalendarIcon }]}
        >
            {(_, localConfig) => (
                <div className="flex justify-center p-8">
                    <InspectableItem component="NeoEmptyState" componentProps={{ title: 'Calendar Module' }} config={config} label="Calendar Placeholder">
                        <NeoEmptyState
                            config={localConfig}
                            title="Calendar Module"
                            description="A robust monthly/weekly/daily calendar view is currently under development."
                            icon={<CalendarIcon size={48} />}
                        />
                    </InspectableItem>
                </div>
            )}
        </ShowcaseLayout>
    );
};
