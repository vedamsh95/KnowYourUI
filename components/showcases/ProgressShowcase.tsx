import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoProgress } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface ProgressShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ProgressShowcase: React.FC<ProgressShowcaseProps> = ({ config }) => {
    const [progress, setProgress] = useState(10);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress === 100) return 0;
                return Math.min(oldProgress + 10, 100);
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <MatrixLayout
            title="Progress"
            description="Indicators for task completion and loading states."
            variant="stack"
        >
            <div className="space-y-8 max-w-2xl mx-auto w-full">

                {/* Linear */}
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Linear Progress</h3>
                    <div className="space-y-6">
                        <InspectableItem component="NeoProgress" componentProps={{ value: 30, size: 's' }} config={config} label="Small 30%">
                            <NeoProgress config={config} value={30} size="s" />
                        </InspectableItem>
                        <InspectableItem component="NeoProgress" componentProps={{ value: 60, size: 'm' }} config={config} label="Medium 60%">
                            <NeoProgress config={config} value={60} size="m" />
                        </InspectableItem>
                        <InspectableItem component="NeoProgress" componentProps={{ value: 75, size: 'l', showValue: true }} config={config} label="Large with Value">
                            <NeoProgress config={config} value={progress} size="l" showValue />
                        </InspectableItem>
                        <InspectableItem component="NeoProgress" componentProps={{ value: 0, variant: 'indeterminate', size: 'm' }} config={config} label="Indeterminate">
                            <NeoProgress config={config} value={0} variant="indeterminate" size="m" />
                        </InspectableItem>
                    </div>
                </div>

                {/* Circular */}
                <div className="space-y-4 p-6 border border-white/10 rounded-lg bg-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Circular Progress</h3>
                    <div className="flex items-center justify-around gap-8">
                        <InspectableItem component="NeoProgress" componentProps={{ value: 45, variant: 'circular', size: 's' }} config={config} label="Circular Small">
                            <NeoProgress config={config} value={progress} variant="circular" size="s" />
                        </InspectableItem>
                        <InspectableItem component="NeoProgress" componentProps={{ value: 75, variant: 'circular', size: 'm' }} config={config} label="Circular Medium">
                            <NeoProgress config={config} value={75} variant="circular" size="m" />
                        </InspectableItem>
                        <InspectableItem component="NeoProgress" componentProps={{ value: 90, variant: 'circular', size: 'l', showValue: true }} config={config} label="Circular Large">
                            <NeoProgress config={config} value={progress} variant="circular" size="l" showValue />
                        </InspectableItem>
                    </div>
                </div>

            </div>
        </MatrixLayout>
    );
};
