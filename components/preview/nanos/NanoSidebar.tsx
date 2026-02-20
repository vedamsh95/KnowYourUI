import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoSidebar } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { Home, BarChart, Settings } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSidebar: React.FC<NanoProps> = ({ config }) => {
    const [collapsed, setCollapsed] = useState(true);

    return (
        <NanoWrapper config={config}>
            <div
                className="w-full h-full flex bg-gray-50 overflow-hidden"
                onMouseEnter={() => setCollapsed(false)}
                onMouseLeave={() => setCollapsed(true)}
            >
                <NeoSidebar
                    config={config}
                    collapsed={collapsed}
                    onToggle={() => setCollapsed(!collapsed)}
                    items={[
                        { id: '1', label: 'Home', icon: <Home size={14} />, active: true },
                        { id: '2', label: 'Data', icon: <BarChart size={14} /> },
                        { id: '3', label: 'Settings', icon: <Settings size={14} /> },
                    ]}
                    className="h-full border-r"
                    style={{ fontSize: '11px' }}
                />
                <div className="flex-1 p-3 space-y-2">
                    <div className="h-20 bg-white border border-gray-100 rounded-lg shadow-sm"></div>
                    <div className="h-20 bg-white border border-gray-100 rounded-lg shadow-sm opacity-50"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
