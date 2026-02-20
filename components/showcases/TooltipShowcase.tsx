import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoTooltip, NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface TooltipShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const TooltipShowcase: React.FC<TooltipShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Tooltips"
            columns={['Top', 'Bottom', 'Left', 'Right']}
            rows={['Text Only', 'Rich Content']}
        >
            {/* Text Only Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full my-12">
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'top', content: 'Top Tooltip' }} config={config} label="Top Tooltip">
                    <NeoTooltip config={config} position="top" content="Top Tooltip">
                        <NeoButton config={config} variant="outline" size="s">Hover Top</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'bottom', content: 'Bottom Tooltip' }} config={config} label="Bottom Tooltip">
                    <NeoTooltip config={config} position="bottom" content="Bottom Tooltip">
                        <NeoButton config={config} variant="outline" size="s">Hover Bottom</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'left', content: 'Left Tooltip' }} config={config} label="Left Tooltip">
                    <NeoTooltip config={config} position="left" content="Left Tooltip">
                        <NeoButton config={config} variant="outline" size="s">Hover Left</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'right', content: 'Right Tooltip' }} config={config} label="Right Tooltip">
                    <NeoTooltip config={config} position="right" content="Right Tooltip">
                        <NeoButton config={config} variant="outline" size="s">Hover Right</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
            </div>

            {/* Rich Content Row */}
            <div className="grid grid-cols-4 gap-4 items-center justify-items-center w-full my-12">
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'top' }} config={config} label="Rich Top">
                    <NeoTooltip config={config} position="top" content={<div className="text-center"><div className="font-bold">Header</div>Text</div>}>
                        <NeoButton config={config} variant="secondary" size="s">Rich Top</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'bottom' }} config={config} label="Rich Bottom">
                    <NeoTooltip config={config} position="bottom" content={<div className="flex gap-2"><span>Icon</span><span>Text</span></div>}>
                        <NeoButton config={config} variant="secondary" size="s">Rich Bottom</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'left' }} config={config} label="Multiline">
                    <NeoTooltip config={config} position="left" content="Multi-line\nTooltip\nContent">
                        <NeoButton config={config} variant="secondary" size="s">Multiline</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
                <InspectableItem component="NeoTooltip" componentProps={{ position: 'right' }} config={config} label="Styled">
                    <NeoTooltip config={config} position="right" content={<span className="text-neo-pink">Styled Text</span>}>
                        <NeoButton config={config} variant="secondary" size="s">Styled</NeoButton>
                    </NeoTooltip>
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
