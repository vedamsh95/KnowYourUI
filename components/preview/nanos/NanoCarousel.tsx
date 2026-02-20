import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoCarousel: React.FC<NanoProps> = ({ config }) => {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIdx(prev => (prev + 1) % 3);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <NanoWrapper config={config}>
            <div className="w-full h-full p-4 relative overflow-hidden flex items-center justify-center">
                <div className="flex gap-4 transition-transform duration-500" style={{ transform: `translateX(-${idx * 60}%)` }}>
                    {[0, 1, 2].map(i => (
                        <div key={i} className="flex-shrink-0 w-24 h-16 bg-gray-100 rounded-lg border border-gray-200 shadow-sm flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-gray-200 opacity-50"></div>
                        </div>
                    ))}
                </div>
                {/* Indicators */}
                <div className="absolute bottom-2 flex gap-1">
                    {[0, 1, 2].map(i => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === idx ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                    ))}
                </div>
            </div>
        </NanoWrapper>
    );
};
