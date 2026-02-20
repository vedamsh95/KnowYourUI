import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSlider: React.FC<NanoProps> = ({ config }) => {
    const [val, setVal] = useState(30);

    useEffect(() => {
        const interval = setInterval(() => {
            setVal(prev => (prev > 90 ? 10 : prev + 10));
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <NanoWrapper config={config}>
            <div className="w-full px-6">
                <div className="relative w-full h-1 bg-gray-200 rounded-full">
                    <div
                        className="absolute h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${val}%` }}
                    />
                    <div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-gray-300 rounded-full shadow-sm transition-all duration-500"
                        style={{ left: `${val}%` }}
                    />
                </div>
            </div>
        </NanoWrapper>
    );
};
