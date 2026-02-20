import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoRadio } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface RadioShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const RadioShowcase: React.FC<RadioShowcaseProps> = ({ config }) => {
    const [r1, setR1] = useState('opt1');

    return (
        <MatrixLayout
            title="Radio Buttons"
            columns={['Unchecked', 'Checked', 'Interactive', 'Disabled']}
            rows={['Standard']}
        >
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoRadio" componentProps={{ label: 'Option A', checked: false }} config={config} label="Unchecked">
                    <NeoRadio config={config} label="Option A" checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{ label: 'Option B', checked: true }} config={config} label="Checked">
                    <NeoRadio config={config} label="Option B" checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{ label: 'Pick One' }} config={config} label="Interactive">
                    <div className="flex flex-col gap-2">
                        <NeoRadio config={config} label="Pick One" checked={r1 === 'opt1'} onChange={() => setR1('opt1')} />
                        <NeoRadio config={config} label="Or This" checked={r1 === 'opt2'} onChange={() => setR1('opt2')} />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{ label: 'Disabled', checked: true, disabled: true }} config={config} label="Disabled">
                    <NeoRadio config={config} label="Disabled" checked={true} disabled />
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
