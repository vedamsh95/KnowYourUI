import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoSwitch } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface ToggleShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ToggleShowcase: React.FC<ToggleShowcaseProps> = ({ config }) => {
    const [s1, setS1] = useState(false);

    return (
        <MatrixLayout
            title="Toggles & Switches"
            columns={['Off', 'On', 'Interactive', 'Disabled']}
            rows={['Standard']}
        >
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoSwitch" componentProps={{ checked: false }} config={config} label="Switch Off">
                    <NeoSwitch config={config} checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{ checked: true }} config={config} label="Switch On">
                    <NeoSwitch config={config} checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{ checked: false }} config={config} label="Interactive Switch">
                    <NeoSwitch config={config} checked={s1} onChange={setS1} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{ checked: true, disabled: true }} config={config} label="Disabled Switch">
                    <NeoSwitch config={config} checked={true} disabled />
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
