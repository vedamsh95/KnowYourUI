import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoFileUpload } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface FileUploadShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const FileUploadShowcase: React.FC<FileUploadShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="File Upload"
            columns={['Dropzone', 'Button', 'Avatar']}
            rows={['Standard', 'Single File', 'Accept Images']}
        >
            {/* Standard Row */}
            <div className="grid grid-cols-3 gap-8 items-start justify-items-center w-full">
                <InspectableItem component="NeoFileUpload" componentProps={{ multiple: true }} config={config} label="Dropzone Multi">
                    <NeoFileUpload config={config} multiple />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'button', multiple: true }} config={config} label="Button Multi">
                    <NeoFileUpload config={config} variant="button" multiple />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'avatar' }} config={config} label="Avatar Upload">
                    <NeoFileUpload config={config} variant="avatar" />
                </InspectableItem>
            </div>

            {/* Single File Row */}
            <div className="grid grid-cols-3 gap-8 items-start justify-items-center w-full">
                <InspectableItem component="NeoFileUpload" componentProps={{ multiple: false }} config={config} label="Dropzone Single">
                    <NeoFileUpload config={config} multiple={false} />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'button', multiple: false }} config={config} label="Button Single">
                    <NeoFileUpload config={config} variant="button" multiple={false} />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'avatar' }} config={config} label="Avatar Single">
                    <NeoFileUpload config={config} variant="avatar" />
                </InspectableItem>
            </div>

            {/* Accept Images Row */}
            <div className="grid grid-cols-3 gap-8 items-start justify-items-center w-full">
                <InspectableItem component="NeoFileUpload" componentProps={{ accept: 'image/*' }} config={config} label="Image Dropzone">
                    <NeoFileUpload config={config} accept="image/*" />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'button', accept: 'image/*' }} config={config} label="Image Button">
                    <NeoFileUpload config={config} variant="button" accept="image/*" />
                </InspectableItem>
                <InspectableItem component="NeoFileUpload" componentProps={{ variant: 'avatar', accept: 'image/*' }} config={config} label="Image Avatar">
                    <NeoFileUpload config={config} variant="avatar" accept="image/*" />
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
