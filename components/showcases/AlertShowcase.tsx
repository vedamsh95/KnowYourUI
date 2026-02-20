import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoAlert, NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';
import { Terminal, CreditCard, RefreshCw } from 'lucide-react';

interface AlertShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const AlertShowcase: React.FC<AlertShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Alerts"
            description="Contextual feedback messages for user actions."
            columns={['Standard', 'With Actions', 'Dismissible', 'Promotional']}
            rows={['Info / Success', 'Warning / Error']}
        >
            {/* Row 1: Positive/Neutral */}
            <div className="grid grid-cols-4 gap-4 items-start w-full">
                {/* Standard */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'info', title: 'Update Available' }} childrenText="New software version 2.4.0 is ready to install." config={config} label="Info Alert">
                        <NeoAlert config={config} variant="info" title="Update Available">
                            New software version 2.4.0 is ready to install.
                        </NeoAlert>
                    </InspectableItem>
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'success', title: 'Payment Successful' }} childrenText="Your transaction has been processed." config={config} label="Success Alert">
                        <NeoAlert config={config} variant="success" title="Payment Successful">
                            Your transaction has been processed.
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* With Actions */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'info', title: 'Scheduled Maintenance' }} childrenText="System will be down for 2 hours tonight." config={config} label="Info + Actions">
                        <NeoAlert config={config} variant="info" title="Scheduled Maintenance">
                            <div className="space-y-3">
                                <p>System will be down for 2 hours tonight.</p>
                                <div className="flex gap-2">
                                    <NeoButton config={config} size="s" variant="primary">View Status</NeoButton>
                                    <NeoButton config={config} size="s" variant="ghost">Remind Me</NeoButton>
                                </div>
                            </div>
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* Dismissible */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'info', title: 'Tip of the day' }} childrenText="You can customize your dashboard layout." config={config} label="Dismissible Info">
                        <NeoAlert config={config} variant="info" title="Tip of the day" onClose={() => { }}>
                            You can customize your dashboard layout.
                        </NeoAlert>
                    </InspectableItem>
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'success', title: 'Profile Saved' }} childrenText="All changes processed successfully." config={config} label="Dismissible Success">
                        <NeoAlert config={config} variant="success" title="Profile Saved" onClose={() => { }}>
                            All changes processed successfully.
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* Promotional */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'info', title: 'CLI Available' }} childrenText="Try our new command line interface for faster workflow." config={config} label="Custom Icon Alert">
                        <NeoAlert config={config} variant="info" icon={<Terminal size={20} />} title="CLI Available">
                            Try our new command line interface for faster workflow.
                        </NeoAlert>
                    </InspectableItem>
                </div>
            </div>

            {/* Row 2: Warning/Error */}
            <div className="grid grid-cols-4 gap-4 items-start w-full">
                {/* Standard */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'warning', title: 'Storage Low' }} childrenText="You have used 95% of your storage space." config={config} label="Warning Alert">
                        <NeoAlert config={config} variant="warning" title="Storage Low">
                            You have used 95% of your storage space.
                        </NeoAlert>
                    </InspectableItem>
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'error', title: 'Connection Failed' }} childrenText="Could not connect to the database server." config={config} label="Error Alert">
                        <NeoAlert config={config} variant="error" title="Connection Failed">
                            Could not connect to the database server.
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* With Actions */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'error', title: 'Payment Declined' }} childrenText="Please update your payment method." config={config} label="Error + Actions">
                        <NeoAlert config={config} variant="error" title="Payment Declined">
                            <div className="space-y-3">
                                <p>Please update your payment method.</p>
                                <div className="flex gap-2">
                                    <NeoButton config={config} size="s" variant="secondary"><CreditCard size={14} className="mr-2" />Update</NeoButton>
                                    <NeoButton config={config} size="s" variant="ghost">Retry</NeoButton>
                                </div>
                            </div>
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* Dismissible */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'warning', title: 'Browser Outdated' }} childrenText="Security features may be limited." config={config} label="Dismissible Warning">
                        <NeoAlert config={config} variant="warning" title="Browser Outdated" onClose={() => { }}>
                            Security features may be limited.
                        </NeoAlert>
                    </InspectableItem>
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'error', title: 'Upload Failed' }} childrenText="File size exceeds the 50MB limit." config={config} label="Dismissible Error">
                        <NeoAlert config={config} variant="error" title="Upload Failed" onClose={() => { }}>
                            File size exceeds the 50MB limit.
                        </NeoAlert>
                    </InspectableItem>
                </div>

                {/* System Error */}
                <div className="space-y-4">
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'error', title: 'Sync Error' }} childrenText="Data out of sync." config={config} label="Sync Error Alert">
                        <NeoAlert config={config} variant="error" icon={<RefreshCw size={20} />} title="Sync Error">
                            <div className="space-y-2">
                                <p>Data out of sync.</p>
                                <NeoButton config={config} size="s" variant="outline" className="w-full">Force Sync</NeoButton>
                            </div>
                        </NeoAlert>
                    </InspectableItem>
                </div>
            </div>

        </MatrixLayout>
    );
};
