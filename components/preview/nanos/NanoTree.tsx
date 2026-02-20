import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoTree } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTree: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full max-w-[200px] text-xs">
                <NeoTree
                    config={config}
                    data={[
                        {
                            id: '1',
                            label: 'src',
                            children: [
                                { id: '1-1', label: 'components', children: [{ id: '1-1-1', label: 'Button.tsx' }] },
                                { id: '1-2', label: 'utils.ts' }
                            ]
                        },
                        { id: '2', label: 'package.json' }
                    ]}
                />
            </div>
        </NanoWrapper>
    );
};
