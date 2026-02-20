import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoButton } from '../NeoButton';
import { NanoWrapper } from './NanoWrapper';
import { MousePointer2 } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoButton: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-2 items-center">
                <NeoButton config={config} variant="primary" size="s">
                    Click Me
                </NeoButton>
                <div className="flex gap-2">
                    <NeoButton config={config} variant="secondary" size="xs">
                        2
                    </NeoButton>
                    <NeoButton config={config} variant="destructive" size="xs">
                        X
                    </NeoButton>
                </div>

                {/* Cursor Graphic for effect */}
                <div className="absolute -bottom-4 -right-4 opacity-0 group-hover/nano:opacity-100 transition-opacity duration-300 pointer-events-none text-black/20">
                    <MousePointer2 className="w-12 h-12 fill-black/20" />
                </div>
            </div>
        </NanoWrapper>
    );
};
