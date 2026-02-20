import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoCheckbox } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface CheckboxShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const CheckboxShowcase: React.FC<CheckboxShowcaseProps> = ({ config }) => {
    const [c1, setC1] = useState(false);

    return (
        <MatrixLayout
            title="Checkboxes"
            columns={['Unchecked', 'Checked', 'Interactive', 'Disabled']}
            rows={['Standard']}
        >
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoCheckbox" componentProps={{ label: 'Option', checked: false }} config={config} label="Unchecked">
                    <NeoCheckbox config={config} label="Option" checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{ label: 'Selected', checked: true }} config={config} label="Checked">
                    <NeoCheckbox config={config} label="Selected" checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{ label: 'Toggle Me', checked: false }} config={config} label="Interactive">
                    <NeoCheckbox config={config} label="Toggle Me" checked={c1} onChange={setC1} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{ label: 'Disabled', checked: true, disabled: true }} config={config} label="Disabled">
                    <NeoCheckbox config={config} label="Disabled" checked={true} disabled />
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
