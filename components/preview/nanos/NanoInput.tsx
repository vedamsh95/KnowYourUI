import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoInput } from '../NeoInput';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoInput: React.FC<NanoProps> = ({ config }) => {
    const [val, setVal] = useState("");

    return (
        <NanoWrapper config={config}>
            <div className="w-48 transform transition-all duration-300 group-hover/nano:scale-105">
                <div className="pointer-events-none group-hover/nano:pointer-events-auto">
                    <NeoInput
                        config={config}
                        placeholder="Type here..."
                        label="Label"
                        value={val}
                        onChange={setVal}
                    />
                </div>
            </div>
        </NanoWrapper>
    );
};
