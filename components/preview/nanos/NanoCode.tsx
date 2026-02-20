import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoCode: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full bg-slate-900 rounded p-3 font-mono text-[6px] text-slate-300 leading-tight">
                <div className="flex gap-1 mb-1 opacity-50">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                </div>
                <div><span className="text-purple-400">const</span> <span className="text-blue-400">App</span> = () {'=>'} {'{'}</div>
                <div className="pl-2"><span className="text-purple-400">return</span> <span className="text-green-400">'Hello'</span>;</div>
                <div>{'}'}</div>
            </div>
        </NanoWrapper>
    );
};
