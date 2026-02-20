import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoAvatar } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoAvatar: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex items-center justify-center relative w-32 h-16">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="absolute transition-all duration-300 ease-out origin-bottom-left"
                        style={{
                            left: '50%',
                            transform: `translateX(-50%) translateX(${i * -10}px)`
                        }}
                    >
                        <div
                            className="group-hover/nano:translate-x-[var(--x)] group-hover/nano:rotate-[var(--r)] transition-transform duration-300"
                            style={{
                                '--x': `${(i - 1) * 30}px`,
                                '--r': `${(i - 1) * 15}deg`
                            } as React.CSSProperties}
                        >
                            <NeoAvatar
                                config={config}
                                size="m"
                                initials={`U${i + 1}`}
                                style={{
                                    border: `2px solid ${config.colors.background}`,
                                    zIndex: i
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </NanoWrapper>
    );
};
