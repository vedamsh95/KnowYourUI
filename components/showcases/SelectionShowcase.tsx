import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoCheckbox, NeoRadio, NeoSwitch } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface SelectionShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SelectionShowcase: React.FC<SelectionShowcaseProps> = ({ config }) => {
    // Independent states for interactive demo
    const [c1, setC1] = useState(false);
    const [c2, setC2] = useState(true);
    const [r1, setR1] = useState('opt1');
    const [s1, setS1] = useState(false);
    const [s2, setS2] = useState(true);

    return (
        <MatrixLayout
            title="Selection Controls"
            columns={['Unchecked', 'Checked', 'Interactive', 'Disabled']}
            rows={['Checkbox', 'Radio', 'Switch']}
        >
            {/* Checkbox Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoCheckbox" componentProps={{ checked: false }} config={config} label="Unchecked Checkbox">
                    <NeoCheckbox config={config} label="Option" checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{ checked: true }} config={config} label="Checked Checkbox">
                    <NeoCheckbox config={config} label="Selected" checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{}} config={config} label="Interactive Checkbox">
                    <NeoCheckbox config={config} label="Toggle Me" checked={c1} onChange={setC1} />
                </InspectableItem>
                <InspectableItem component="NeoCheckbox" componentProps={{ checked: true, disabled: true }} config={config} label="Disabled Checkbox">
                    <NeoCheckbox config={config} label="Disabled" checked={true} disabled />
                </InspectableItem>
            </div>

            {/* Radio Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoRadio" componentProps={{ checked: false }} config={config} label="Unchecked Radio">
                    <NeoRadio config={config} label="Option A" checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{ checked: true }} config={config} label="Checked Radio">
                    <NeoRadio config={config} label="Option B" checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{}} config={config} label="Interactive Radio">
                    <div className="flex flex-col gap-2">
                        <NeoRadio config={config} label="Pick One" checked={r1 === 'opt1'} onChange={() => setR1('opt1')} />
                        <NeoRadio config={config} label="Or This" checked={r1 === 'opt2'} onChange={() => setR1('opt2')} />
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoRadio" componentProps={{ checked: true, disabled: true }} config={config} label="Disabled Radio">
                    <NeoRadio config={config} label="Disabled" checked={true} disabled />
                </InspectableItem>
            </div>

            {/* Switch Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoSwitch" componentProps={{ checked: false }} config={config} label="Off Switch">
                    <NeoSwitch config={config} checked={false} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{ checked: true }} config={config} label="On Switch">
                    <NeoSwitch config={config} checked={true} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{}} config={config} label="Interactive Switch">
                    <NeoSwitch config={config} checked={s1} onChange={setS1} />
                </InspectableItem>
                <InspectableItem component="NeoSwitch" componentProps={{ checked: true, disabled: true }} config={config} label="Disabled Switch">
                    <NeoSwitch config={config} checked={true} disabled />
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
