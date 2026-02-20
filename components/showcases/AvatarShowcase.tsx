import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoAvatar } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface AvatarShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const AvatarShowcase: React.FC<AvatarShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Avatars"
            columns={['Initials', 'Icon Fallback', 'Image', 'With Status']}
            rows={['Small', 'Medium', 'Large']}
        >
            {/* Small Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoAvatar" componentProps={{ size: 's', initials: 'SM' }} config={config} label="Small Initials">
                    <NeoAvatar config={config} size="s" initials="SM" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 's' }} config={config} label="Small Icon">
                    <NeoAvatar config={config} size="s" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 's', src: 'https://i.pravatar.cc/150?u=1' }} config={config} label="Small Image">
                    <NeoAvatar config={config} size="s" src="https://i.pravatar.cc/150?u=1" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 's', status: 'online', initials: 'ON' }} config={config} label="Small Online">
                    <NeoAvatar config={config} size="s" status="online" initials="ON" />
                </InspectableItem>
            </div>

            {/* Medium Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'm', initials: 'MD' }} config={config} label="Medium Initials">
                    <NeoAvatar config={config} size="m" initials="MD" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'm' }} config={config} label="Medium Icon">
                    <NeoAvatar config={config} size="m" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'm', src: 'https://i.pravatar.cc/150?u=2' }} config={config} label="Medium Image">
                    <NeoAvatar config={config} size="m" src="https://i.pravatar.cc/150?u=2" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'm', status: 'busy', initials: 'BZ' }} config={config} label="Medium Busy">
                    <NeoAvatar config={config} size="m" status="busy" initials="BZ" />
                </InspectableItem>
            </div>

            {/* Large Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'l', initials: 'LG' }} config={config} label="Large Initials">
                    <NeoAvatar config={config} size="l" initials="LG" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'l' }} config={config} label="Large Icon">
                    <NeoAvatar config={config} size="l" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'l', src: 'https://i.pravatar.cc/150?u=3' }} config={config} label="Large Image">
                    <NeoAvatar config={config} size="l" src="https://i.pravatar.cc/150?u=3" />
                </InspectableItem>
                <InspectableItem component="NeoAvatar" componentProps={{ size: 'l', status: 'away', initials: 'AW' }} config={config} label="Large Away">
                    <NeoAvatar config={config} size="l" status="away" initials="AW" />
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
