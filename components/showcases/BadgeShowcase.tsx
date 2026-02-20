import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoBadge } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface BadgeShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const BadgeShowcase: React.FC<BadgeShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Badges"
            columns={['Solid', 'Outline', 'Soft', 'Interactive']}
            rows={['Neutral', 'Brand', 'Success', 'Error']}
        >
            {/* Neutral Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'neutral', status: 'solid' }} childrenText="Neutral" config={config} label="Neutral Solid">
                    <NeoBadge config={config} variant="neutral" status="solid">Neutral</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'neutral', status: 'outline' }} childrenText="Neutral" config={config} label="Neutral Outline">
                    <NeoBadge config={config} variant="neutral" status="outline">Neutral</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'neutral', status: 'soft' }} childrenText="Neutral" config={config} label="Neutral Soft">
                    <NeoBadge config={config} variant="neutral" status="soft">Neutral</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'neutral' }} childrenText="Dismiss" config={config} label="Neutral Dismiss">
                    <NeoBadge config={config} variant="neutral" onDismiss={() => { }}>Dismiss</NeoBadge>
                </InspectableItem>
            </div>

            {/* Brand Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'brand', status: 'solid' }} childrenText="Brand" config={config} label="Brand Solid">
                    <NeoBadge config={config} variant="brand" status="solid">Brand</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'brand', status: 'outline' }} childrenText="Brand" config={config} label="Brand Outline">
                    <NeoBadge config={config} variant="brand" status="outline">Brand</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'brand', status: 'soft' }} childrenText="Brand" config={config} label="Brand Soft">
                    <NeoBadge config={config} variant="brand" status="soft">Brand</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'brand' }} childrenText="Dismiss" config={config} label="Brand Dismiss">
                    <NeoBadge config={config} variant="brand" onDismiss={() => { }}>Dismiss</NeoBadge>
                </InspectableItem>
            </div>

            {/* Success Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'success', status: 'solid' }} childrenText="Success" config={config} label="Success Solid">
                    <NeoBadge config={config} variant="success" status="solid">Success</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'success', status: 'outline' }} childrenText="Success" config={config} label="Success Outline">
                    <NeoBadge config={config} variant="success" status="outline">Success</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'success', status: 'soft' }} childrenText="Success" config={config} label="Success Soft">
                    <NeoBadge config={config} variant="success" status="soft">Success</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'success' }} childrenText="Dismiss" config={config} label="Success Dismiss">
                    <NeoBadge config={config} variant="success" onDismiss={() => { }}>Dismiss</NeoBadge>
                </InspectableItem>
            </div>

            {/* Error Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'error', status: 'solid' }} childrenText="Error" config={config} label="Error Solid">
                    <NeoBadge config={config} variant="error" status="solid">Error</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'error', status: 'outline' }} childrenText="Error" config={config} label="Error Outline">
                    <NeoBadge config={config} variant="error" status="outline">Error</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'error', status: 'soft' }} childrenText="Error" config={config} label="Error Soft">
                    <NeoBadge config={config} variant="error" status="soft">Error</NeoBadge>
                </InspectableItem>
                <InspectableItem component="NeoBadge" componentProps={{ variant: 'error' }} childrenText="Dismiss" config={config} label="Error Dismiss">
                    <NeoBadge config={config} variant="error" onDismiss={() => { }}>Dismiss</NeoBadge>
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
