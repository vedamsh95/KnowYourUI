import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoModal, NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface ModalShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ModalShowcase: React.FC<ModalShowcaseProps> = ({ config }) => {
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const openFor = (id: string) => setActiveModal(id);
    const close = () => setActiveModal(null);

    return (
        <MatrixLayout
            title="Modals"
            columns={['Small', 'Medium', 'Large']}
            rows={['Information', 'Confirmation', 'Destructive']}
        >
            {/* Info Row */}
            <div className="grid grid-cols-3 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{}} childrenText="Open Small" config={config} label="Info Small Trigger">
                    <NeoButton config={config} onClick={() => openFor('info-s')}>Open Small</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{}} childrenText="Open Medium" config={config} label="Info Medium Trigger">
                    <NeoButton config={config} onClick={() => openFor('info-m')}>Open Medium</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{}} childrenText="Open Large" config={config} label="Info Large Trigger">
                    <NeoButton config={config} onClick={() => openFor('info-l')}>Open Large</NeoButton>
                </InspectableItem>
            </div>

            {/* Confirm Row */}
            <div className="grid grid-cols-3 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Confirm Small" config={config} label="Confirm Small Trigger">
                    <NeoButton config={config} variant="secondary" onClick={() => openFor('confirm-s')}>Confirm Small</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Confirm Medium" config={config} label="Confirm Medium Trigger">
                    <NeoButton config={config} variant="secondary" onClick={() => openFor('confirm-m')}>Confirm Medium</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Confirm Large" config={config} label="Confirm Large Trigger">
                    <NeoButton config={config} variant="secondary" onClick={() => openFor('confirm-l')}>Confirm Large</NeoButton>
                </InspectableItem>
            </div>

            {/* Destructive Row */}
            <div className="grid grid-cols-3 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Delete Small" config={config} label="Delete Small Trigger">
                    <NeoButton config={config} variant="outline" className="border-red-500 text-red-500" onClick={() => openFor('dest-s')}>Delete Small</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Delete Medium" config={config} label="Delete Medium Trigger">
                    <NeoButton config={config} variant="outline" className="border-red-500 text-red-500" onClick={() => openFor('dest-m')}>Delete Medium</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} childrenText="Delete Large" config={config} label="Delete Large Trigger">
                    <NeoButton config={config} variant="outline" className="border-red-500 text-red-500" onClick={() => openFor('dest-l')}>Delete Large</NeoButton>
                </InspectableItem>
            </div>

            {/* Actual Modals */}
            <NeoModal config={config} isOpen={!!activeModal} onClose={close} title="Modal Title" size={activeModal?.split('-')[1] as any || 'm'}>
                <p>This is a {activeModal} modal.</p>
                <div className="mt-4 flex justify-end gap-2">
                    <NeoButton config={config} variant="ghost" onClick={close}>Close</NeoButton>
                    <NeoButton config={config} onClick={close}>Confirm</NeoButton>
                </div>
            </NeoModal>

        </MatrixLayout>
    );
};
