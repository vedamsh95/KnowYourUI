import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoBreadcrumbs } from '../NeoComponents';
import { ComponentWrapper } from '../ComponentWrapper';
import { MoreHorizontal, ChevronRight, Slash } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface BreadcrumbShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const BreadcrumbShowcase: React.FC<BreadcrumbShowcaseProps> = ({ config, isInspectorMode, onBack }) => {

    const ITEMS = [
        { label: 'Home', href: '#' },
        { label: 'Components', href: '#' },
        { label: 'Navigation', href: '#' },
        { label: 'Breadcrumbs' }
    ];

    return (
        <ShowcaseLayout
            title="Breadcrumbs"
            description="Indicate current page location."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[
                { id: 'styles', label: 'Styles', icon: MoreHorizontal },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-4">
                        <h3 className="font-bold uppercase opacity-50 text-sm tracking-widest">Default (Chevron)</h3>
                        <div className="p-8 border-2 border-dashed border-current/20 rounded-xl">
                            <InspectableItem component="NeoBreadcrumbs" componentProps={{}} config={config} label="Chevron Breadcrumbs">
                                <NeoBreadcrumbs config={localConfig} items={ITEMS} />
                            </InspectableItem>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-bold uppercase opacity-50 text-sm tracking-widest">Slash Separator</h3>
                        <div className="p-8 border-2 border-dashed border-current/20 rounded-xl">
                            <InspectableItem component="NeoBreadcrumbs" componentProps={{}} config={config} label="Slash Breadcrumbs">
                                <NeoBreadcrumbs config={localConfig} items={ITEMS} separator={<Slash size={12} />} />
                            </InspectableItem>
                        </div>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
