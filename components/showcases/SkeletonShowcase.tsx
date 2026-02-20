import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoSkeleton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SkeletonShowcase: React.FC<Props> = ({ config }) => {
    return (
        <MatrixLayout
            title="Skeletons"
            description="Loading placeholders for various content types."
            variant="grid"
            className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
            {/* Profile Card */}
            <InspectableItem component="NeoSkeleton" componentProps={{ variant: 'circular' }} config={config} label="Profile Skeleton">
                <div className="p-6 border border-white/10 rounded-xl bg-white/5 space-y-4">
                    <div className="flex items-center gap-4">
                        <NeoSkeleton config={config} variant="circular" width={48} height={48} />
                        <div className="space-y-2 flex-1">
                            <NeoSkeleton config={config} width="60%" height="1rem" />
                            <NeoSkeleton config={config} width="40%" height="0.8rem" />
                        </div>
                    </div>
                    <NeoSkeleton config={config} width="100%" height="4rem" className="rounded-lg" />
                </div>
            </InspectableItem>

            {/* Article Card */}
            <InspectableItem component="NeoSkeleton" componentProps={{ variant: 'rectangular' }} config={config} label="Article Skeleton">
                <div className="p-6 border border-white/10 rounded-xl bg-white/5 space-y-4">
                    <NeoSkeleton config={config} variant="rectangular" height={160} className="w-full rounded-lg" />
                    <NeoSkeleton config={config} width="90%" height="1.2rem" />
                    <div className="space-y-2">
                        <NeoSkeleton config={config} width="100%" height="0.8rem" />
                        <NeoSkeleton config={config} width="100%" height="0.8rem" />
                        <NeoSkeleton config={config} width="80%" height="0.8rem" />
                    </div>
                </div>
            </InspectableItem>

            {/* List Items */}
            <InspectableItem component="NeoSkeleton" componentProps={{ variant: 'rectangular' }} config={config} label="List Skeleton">
                <div className="p-6 border border-white/10 rounded-xl bg-white/5 space-y-6">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <NeoSkeleton config={config} variant="rectangular" width={32} height={32} />
                            <div className="flex-1 space-y-2">
                                <NeoSkeleton config={config} width="70%" height="0.8rem" />
                                <NeoSkeleton config={config} width="40%" height="0.6rem" />
                            </div>
                        </div>
                    ))}
                </div>
            </InspectableItem>

        </MatrixLayout>
    );
};
