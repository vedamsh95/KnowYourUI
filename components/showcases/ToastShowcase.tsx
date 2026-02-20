import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoButton } from '../NeoComponents';
import { NeoToastProvider, useToast } from '../preview/NeoToast';
import { InspectableItem } from '../InspectableItem';

interface ToastShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

const ToastTriggers: React.FC<{ config: TextureConfig }> = ({ config }) => {
    const { showToast } = useToast();
    return (
        <div className="w-full">
            {/* Standard Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full mb-12">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Trigger Info" config={config} label="Info Toast">
                    <NeoButton config={config} variant="secondary" onClick={() => showToast('Information Note', 'info')}>Trigger Info</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Trigger Success" config={config} label="Success Toast">
                    <NeoButton config={config} variant="secondary" onClick={() => showToast('Success Message', 'success')}>Trigger Success</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Trigger Warning" config={config} label="Warning Toast">
                    <NeoButton config={config} variant="secondary" onClick={() => showToast('Warning Alert', 'warning')}>Trigger Warning</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Trigger Error" config={config} label="Error Toast">
                    <NeoButton config={config} variant="secondary" onClick={() => showToast('Error Occurred', 'error')}>Trigger Error</NeoButton>
                </InspectableItem>
            </div>

            {/* With Action Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="With Action" config={config} label="Action Toast">
                    <NeoButton config={config} variant="outline" onClick={() => showToast('Update Available', 'info')}>With Action</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Undo Action" config={config} label="Undo Toast">
                    <NeoButton config={config} variant="outline" onClick={() => showToast('File Uploaded', 'success')}>Undo Action</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Retry" config={config} label="Retry Toast">
                    <NeoButton config={config} variant="outline" onClick={() => showToast('Connection Lost', 'warning')}>Retry</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Details" config={config} label="Details Toast">
                    <NeoButton config={config} variant="outline" onClick={() => showToast('Delete Failed', 'error')}>Details</NeoButton>
                </InspectableItem>
            </div>
        </div>
    );
};

export const ToastShowcase: React.FC<ToastShowcaseProps> = ({ config }) => {
    return (
        <NeoToastProvider config={config}>
            <MatrixLayout
                title="Toasts"
                columns={['Info', 'Success', 'Warning', 'Error']}
                rows={['Standard', 'With Action']}
            >
                <ToastTriggers config={config} />
            </MatrixLayout>
        </NeoToastProvider>
    );
};
