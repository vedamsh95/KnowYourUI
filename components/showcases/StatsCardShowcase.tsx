import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoStatsCard, NeoButton } from '../NeoComponents';
import { DollarSign, Users, MousePointer, Cpu, HardDrive, Activity, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const StatsCardShowcase: React.FC<Props> = ({ config }) => {
    return (
        <MatrixLayout
            title="Stats Cards"
            description="KPI displays for various domains."
            columns={['Financial', 'Marketing', 'System Monitor', 'Minimal']}
            rows={['Default', 'With Actions']}
        >
            {/* Row 1: Default Types */}
            <div className="grid grid-cols-4 gap-4 items-start w-full">
                {/* Financial */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Total Revenue', value: '$45,231', trend: 12.5 }} config={config} label="Revenue Card">
                    <NeoStatsCard
                        config={config}
                        title="Total Revenue"
                        value="$45,231"
                        trend={12.5}
                        icon={<DollarSign size={20} />}
                    />
                </InspectableItem>

                {/* Marketing */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Active Users', value: '1,204', trend: -2.4 }} config={config} label="Users Card">
                    <NeoStatsCard
                        config={config}
                        title="Active Users"
                        value="1,204"
                        trend={-2.4}
                        icon={<Users size={20} />}
                    />
                </InspectableItem>

                {/* System */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'CPU Usage', value: '42%' }} config={config} label="CPU Card">
                    <div className="p-4 border border-white/10 rounded-xl bg-white/5 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs text-white/50 uppercase tracking-wider font-bold">CPU Usage</div>
                                <div className="text-2xl font-black text-white mt-1">42%</div>
                            </div>
                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500"><Cpu size={20} /></div>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-1.5">
                            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '42%' }} />
                        </div>
                    </div>
                </InspectableItem>

                {/* Minimal */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Bounce Rate', value: '24.8%' }} config={config} label="Bounce Rate">
                    <div className="p-4 border border-white/10 rounded-xl bg-white/5 flex items-center justify-between">
                        <div>
                            <div className="text-xs text-white/50 font-bold">Bounce Rate</div>
                            <div className="text-xl font-bold text-white">24.8%</div>
                        </div>
                        <div className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded flex items-center gap-1">
                            <ArrowDownRight size={12} /> -12%
                        </div>
                    </div>
                </InspectableItem>
            </div>

            {/* Row 2: Complex / With Actions */}
            <div className="grid grid-cols-4 gap-4 items-start w-full">
                {/* Financial Interactive */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Wallet Balance', value: '2.45 ETH' }} config={config} label="Wallet Card">
                    <div className="p-4 border border-white/10 rounded-xl bg-white/5 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs text-white/50 uppercase tracking-wider font-bold">Wallet Balance</div>
                                <div className="text-2xl font-black text-white mt-1 flex items-baseline gap-1">
                                    2.45 <span className="text-sm text-white/50 font-medium">ETH</span>
                                </div>
                            </div>
                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500"><Wallet size={20} /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <NeoButton config={config} size="s" variant="primary">Deposit</NeoButton>
                            <NeoButton config={config} size="s" variant="ghost">Send</NeoButton>
                        </div>
                    </div>
                </InspectableItem>

                {/* Marketing Detail */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Conversion Rate', value: '3.2%', trend: 0.8, variant: 'glass' }} config={config} label="Conversion Card">
                    <NeoStatsCard
                        config={config}
                        title="Conversion Rate"
                        value="3.2%"
                        trend={0.8}
                        icon={<Activity size={20} />}
                        variant="glass"
                    />
                </InspectableItem>

                {/* System Detail */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Memory', value: '12.4 GB' }} config={config} label="Memory Card">
                    <div className="p-4 border border-white/10 rounded-xl bg-white/5 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs text-white/50 uppercase tracking-wider font-bold">Memory</div>
                                <div className="text-2xl font-black text-white mt-1">12.4 GB</div>
                            </div>
                            <div className="p-2 rounded-lg bg-pink-500/10 text-pink-500"><HardDrive size={20} /></div>
                        </div>
                        <div className="flex gap-1 h-10 items-end">
                            {[40, 65, 30, 80, 55, 70, 45].map((h, i) => (
                                <div key={i} className="flex-1 bg-pink-500/30 rounded-t-sm" style={{ height: `${h}%` }} />
                            ))}
                        </div>
                    </div>
                </InspectableItem>

                {/* Minimal Vertical */}
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Health', value: '98%' }} config={config} label="Health Card">
                    <div className="p-4 border border-white/10 rounded-xl bg-white/5 flex flex-col items-center text-center gap-2">
                        <div className="p-3 rounded-full bg-blue-500/10 text-blue-500"><Activity size={20} /></div>
                        <div>
                            <div className="text-xs text-white/50 font-bold uppercase">Health</div>
                            <div className="text-xl font-bold text-white">98%</div>
                        </div>
                    </div>
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
