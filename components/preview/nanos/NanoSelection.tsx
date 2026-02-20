import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoCheckbox, NeoSwitch, NeoRadio } from '../../NeoComponents'; // ../../NeoComponents is correct from preview/nanos
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSelection: React.FC<NanoProps> = ({ config }) => {
    const [check, setCheck] = useState(true);
    const [switchVal, setSwitchVal] = useState(true);
    const [radio, setRadio] = useState(true);

    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-3 scale-90">
                <NeoSwitch
                    config={config}
                    checked={switchVal}
                    onChange={setSwitchVal}
                    label="Toggle"
                />
                <NeoCheckbox
                    config={config}
                    checked={check}
                    onChange={setCheck}
                    label="Check"
                />
                <div className="flex gap-4">
                    <NeoRadio
                        config={config}
                        checked={radio}
                        onChange={() => setRadio(true)}
                        label="A"
                    />
                    <NeoRadio
                        config={config}
                        checked={!radio}
                        onChange={() => setRadio(false)}
                        label="B"
                    />
                </div>
            </div>
        </NanoWrapper>
    );
};
