import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoTooltip, NeoButton } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { HelpCircle } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTooltip: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="group-hover/nano:scale-110 transition-transform">
                <NeoTooltip config={config} content="I'm a tooltip!" position="top">
                    <NeoButton config={config} variant="surface" size="s">
                        <HelpCircle size={16} />
                    </NeoButton>
                </NeoTooltip>
            </div>
        </NanoWrapper>
    );
};
