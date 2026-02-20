import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../../types';
import { NeoProgress } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoProgress: React.FC<NanoProps> = ({ config }) => {
    const [progress, setProgress] = useState(30);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(p => (p + 20) % 110);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <NanoWrapper config={config}>
            <div className="w-full flex flex-col gap-4 px-4 items-center">
                <NeoProgress config={config} value={progress} size="s" />
                <NeoProgress config={config} value={100 - progress} variant="circular" size="s" />
            </div>
        </NanoWrapper>
    );
};
