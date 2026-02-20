import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoDivider } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface DividerShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const DividerShowcase: React.FC<DividerShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Dividers"
            columns={['Standard', 'With Text', 'Left Aligned', 'Right Aligned']}
            rows={['Horizontal', 'Vertical']}
        >
            {/* Horizontal Row */}
            <div className="grid grid-cols-4 gap-8 items-center justify-items-center w-full px-8">
                <InspectableItem component="NeoDivider" componentProps={{}} config={config} label="Standard">
                    <div className="w-full"><NeoDivider config={config} /></div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{}} childrenText="Center" config={config} label="With Text">
                    <div className="w-full"><NeoDivider config={config}>Center</NeoDivider></div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{ align: 'left' }} childrenText="Left" config={config} label="Left Aligned">
                    <div className="w-full"><NeoDivider config={config} align="left">Left</NeoDivider></div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{ align: 'right' }} childrenText="Right" config={config} label="Right Aligned">
                    <div className="w-full"><NeoDivider config={config} align="right">Right</NeoDivider></div>
                </InspectableItem>
            </div>

            {/* Vertical Row */}
            <div className="grid grid-cols-4 gap-8 items-center justify-items-center w-full h-32">
                <InspectableItem component="NeoDivider" componentProps={{ orientation: 'vertical' }} config={config} label="Vertical 1">
                    <div className="h-full flex items-center gap-4">Item <NeoDivider config={config} orientation="vertical" /> Item</div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{ orientation: 'vertical' }} config={config} label="Vertical 2">
                    <div className="h-full flex items-center gap-4">One <NeoDivider config={config} orientation="vertical" /> Two</div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{ orientation: 'vertical' }} config={config} label="Vertical 3">
                    <div className="h-full flex items-center gap-4">A <NeoDivider config={config} orientation="vertical" /> B</div>
                </InspectableItem>
                <InspectableItem component="NeoDivider" componentProps={{ orientation: 'vertical' }} config={config} label="Vertical 4">
                    <div className="h-full flex items-center gap-4">Start <NeoDivider config={config} orientation="vertical" /> End</div>
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
