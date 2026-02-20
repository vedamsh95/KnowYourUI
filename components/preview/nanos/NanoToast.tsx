import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { CheckCircle } from 'lucide-react';
import { hexToRgba, getComponentStyles } from '../../preview/utils';

interface NanoProps {
    config: TextureConfig;
}

export const NanoToast: React.FC<NanoProps> = ({ config }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setShow(prev => !prev);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <NanoWrapper config={config}>
            <div className="relative w-full h-full bg-gray-50 overflow-hidden flex flex-col justify-end p-2">
                <div
                    className={`
                        w-full p-2 bg-white shadow-lg rounded-lg border-l-4 border-green-500 flex items-center gap-2
                        transition-all duration-500 transform
                        ${show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}
                    `}
                    style={{ fontFamily: config.fontFamily }}
                >
                    <CheckCircle size={14} className="text-green-500" />
                    <div className="h-1 w-20 bg-gray-200 rounded"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
