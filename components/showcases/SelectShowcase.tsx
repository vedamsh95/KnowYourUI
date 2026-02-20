import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoSelect } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface SelectShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SelectShowcase: React.FC<SelectShowcaseProps> = ({ config }) => {
    const options = [
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'angular', label: 'Angular' },
    ];

    const groupedOptions = [
        { value: 'fe', label: 'Frontend', group: 'Tech' },
        { value: 'be', label: 'Backend', group: 'Tech' },
        { value: 'hr', label: 'HR', group: 'Non-Tech' },
    ];

    return (
        <MatrixLayout
            title="Select"
            columns={['Single', 'Multi-Select', 'Grouped', 'Creatable']}
            rows={['Standard', 'Filled', 'Loading']}
        >
            {/* Standard Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoSelect" componentProps={{ placeholder: 'Select...' }} config={config} label="Single">
                    <NeoSelect config={config} options={options} placeholder="Select..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ multiple: true, placeholder: 'Multi...' }} config={config} label="Multi Select">
                    <NeoSelect config={config} options={options} multiple placeholder="Multi..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ placeholder: 'Groups...' }} config={config} label="Grouped">
                    <NeoSelect config={config} options={groupedOptions} placeholder="Groups..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ creatable: true, placeholder: 'Create...' }} config={config} label="Creatable">
                    <NeoSelect config={config} options={options} creatable placeholder="Create..." />
                </InspectableItem>
            </div>

            {/* Filled Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoSelect" componentProps={{ variant: 'filled', placeholder: 'Filled...' }} config={config} label="Filled Single">
                    <NeoSelect config={config} options={options} placeholder="Filled..." variant="filled" />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ variant: 'filled', multiple: true, placeholder: 'Filled Multi...' }} config={config} label="Filled Multi">
                    <NeoSelect config={config} options={options} multiple placeholder="Filled Multi..." variant="filled" />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ variant: 'filled', placeholder: 'Filled Groups...' }} config={config} label="Filled Grouped">
                    <NeoSelect config={config} options={groupedOptions} placeholder="Filled Groups..." variant="filled" />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ variant: 'filled', creatable: true, placeholder: 'Filled Create...' }} config={config} label="Filled Creatable">
                    <NeoSelect config={config} options={options} creatable placeholder="Filled Create..." variant="filled" />
                </InspectableItem>
            </div>

            {/* Loading Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full">
                <InspectableItem component="NeoSelect" componentProps={{ isLoading: true, placeholder: 'Loading...' }} config={config} label="Loading Single">
                    <NeoSelect config={config} options={[]} isLoading placeholder="Loading..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ isLoading: true, multiple: true, placeholder: 'Loading...' }} config={config} label="Loading Multi">
                    <NeoSelect config={config} options={[]} multiple isLoading placeholder="Loading..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ isLoading: true, placeholder: 'Loading...' }} config={config} label="Loading Grouped">
                    <NeoSelect config={config} options={[]} isLoading placeholder="Loading..." />
                </InspectableItem>
                <InspectableItem component="NeoSelect" componentProps={{ isLoading: true, creatable: true, placeholder: 'Loading...' }} config={config} label="Loading Creatable">
                    <NeoSelect config={config} options={[]} creatable isLoading placeholder="Loading..." />
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
