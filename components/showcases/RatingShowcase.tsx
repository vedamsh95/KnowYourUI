import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { Star } from 'lucide-react';
import { NeoRating } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const RatingShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    const [rating, setRating] = useState(3);
    return (
        <ShowcaseLayout
            title="Rating"
            description="Star rating input."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Star }]}
        >
            {(_, localConfig) => (
                <div className="flex flex-col items-center justify-center p-12 gap-8">
                    <div className="space-y-2 text-center">
                        <h4 className="font-bold opacity-50">Interactive</h4>
                        <InspectableItem component="NeoRating" componentProps={{ value: rating, max: 5 }} config={config} label="Interactive Rating">
                            <NeoRating config={localConfig} value={rating} onChange={setRating} max={5} className="justify-center" />
                        </InspectableItem>
                        <div className="text-sm opacity-50 mt-2">Value: {rating} / 5</div>
                    </div>

                    <div className="space-y-2 text-center">
                        <h4 className="font-bold opacity-50">Read Only</h4>
                        <InspectableItem component="NeoRating" componentProps={{ value: 4, readOnly: true }} config={config} label="Read Only Rating">
                            <NeoRating config={localConfig} value={4} readOnly className="justify-center" />
                        </InspectableItem>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
