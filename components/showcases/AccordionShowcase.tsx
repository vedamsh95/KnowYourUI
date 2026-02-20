import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoAccordion } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface AccordionShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const AccordionShowcase: React.FC<AccordionShowcaseProps> = ({ config }) => {
    const items = [
        {
            id: '1',
            title: 'What is NeoTexture?',
            content: 'NeoTexture is a modern design system focusing on tactile interfaces, smooth animations, and rich user interactions.'
        },
        {
            id: '2',
            title: 'How do I customize functionality?',
            content: 'Each component accepts a config object that defines its behavior and appearance. You can also override styles using the style prop.'
        },
        {
            id: '3',
            title: 'Is it accessible?',
            content: 'Yes, we prioritize accessibility with proper ARIA attributes, keyboard navigation, and contrast ratios.'
        }
    ];

    return (
        <MatrixLayout
            title="Accordion"
            description="Vertically stacked interactive sections."
            variant="stack"
        >
            <div className="w-full max-w-3xl mx-auto space-y-8">
                <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Default Accordion</h3>
                    <InspectableItem component="NeoAccordion" componentProps={{ variant: 'default' }} config={config} label="Default Accordion">
                        <NeoAccordion
                            config={config}
                            items={items}
                            variant="default"
                        />
                    </InspectableItem>
                </div>

                <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Bordered Variant</h3>
                    <InspectableItem component="NeoAccordion" componentProps={{ variant: 'bordered', showSeparators: true }} config={config} label="Bordered Accordion">
                        <NeoAccordion
                            config={config}
                            items={items}
                            variant="bordered"
                            showSeparators
                        />
                    </InspectableItem>
                </div>
            </div>
        </MatrixLayout>
    );
};
