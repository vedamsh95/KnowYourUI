import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { NeoButton } from '../../NeoComponents';

interface NanoProps {
    config: TextureConfig;
}

export const NanoModal: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full h-full relative bg-gray-100 flex items-center justify-center p-4 overflow-hidden group/nano">
                {/* Backdrop */}
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] opacity-0 group-hover/nano:opacity-100 transition-opacity duration-500"></div>

                {/* Modal */}
                <div
                    className="w-full max-w-[180px] bg-white rounded-lg shadow-xl transform scale-90 group-hover/nano:scale-100 transition-all duration-300 relative z-10"
                    style={{ fontFamily: config.fontFamily }}
                >
                    <div className="p-3 border-b flex justify-between items-center">
                        <div className="h-2 w-12 bg-gray-200 rounded"></div>
                        <div className="h-2 w-2 rounded-full bg-red-400"></div>
                    </div>
                    <div className="p-3 space-y-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                    <div className="p-2 border-t flex justify-end gap-2">
                        <div className="h-4 w-10 bg-gray-100 rounded"></div>
                        <div className="h-4 w-10 bg-blue-500 rounded"></div>
                    </div>
                </div>
            </div>
        </NanoWrapper>
    );
};
