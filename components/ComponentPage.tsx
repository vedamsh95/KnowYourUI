import React from 'react';
import { TextureConfig } from '../types';
import { NeoButton, NeoCard } from './NeoComponents';
import { ArrowLeft, Construction, Ruler, PenTool } from 'lucide-react';

interface ComponentPageProps {
    id: string;
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

import { ButtonShowcase } from './showcases/ButtonShowcase';
import { InputShowcase } from './showcases/InputShowcase';
import { CardShowcase } from './showcases/CardShowcase';
import { NavigationShowcase } from './showcases/NavigationShowcase';
import { SelectionShowcase } from './showcases/SelectionShowcase';
import { TypographyShowcase } from './showcases/TypographyShowcase';
import { BadgeShowcase } from './showcases/BadgeShowcase';
import { AvatarShowcase } from './showcases/AvatarShowcase';
import { ListShowcase } from './showcases/ListShowcase';
import { TooltipShowcase } from './showcases/TooltipShowcase';
import { DividerShowcase } from './showcases/DividerShowcase';
import { NavbarShowcase } from './showcases/NavbarShowcase';
import { SidebarShowcase } from './showcases/SidebarShowcase';
import { TabsShowcase } from './showcases/TabsShowcase';
import { BreadcrumbShowcase } from './showcases/BreadcrumbShowcase';
import { DropdownShowcase } from './showcases/DropdownShowcase';
import { AlertShowcase } from './showcases/AlertShowcase';
import { ToastShowcase } from './showcases/ToastShowcase';
import { CheckboxShowcase } from './showcases/CheckboxShowcase';
import { RadioShowcase } from './showcases/RadioShowcase';
import { ToggleShowcase } from './showcases/ToggleShowcase';
import { ModalShowcase } from './showcases/ModalShowcase';
import { ProgressShowcase } from './showcases/ProgressShowcase';
import { PopoverShowcase } from './showcases/PopoverShowcase';
import { AccordionShowcase } from './showcases/AccordionShowcase';
import { TableShowcase } from './showcases/TableShowcase';
import { PaginationShowcase } from './showcases/PaginationShowcase';
import { EmptyStateShowcase } from './showcases/EmptyStateShowcase';
import { SkeletonShowcase } from './showcases/SkeletonShowcase';
import { CarouselShowcase } from './showcases/CarouselShowcase';
import { TreeShowcase } from './showcases/TreeShowcase';
import { CommandPaletteShowcase } from './showcases/CommandPaletteShowcase';
import { CodeBlockShowcase } from './showcases/CodeBlockShowcase';
import { CalendarShowcase } from './showcases/CalendarShowcase';
import { TourShowcase } from './showcases/TourShowcase';
import { KanbanShowcase } from './showcases/KanbanShowcase';
import { RatingShowcase } from './showcases/RatingShowcase';
import { ShareShowcase } from './showcases/ShareShowcase';
import { SelectShowcase } from './showcases/SelectShowcase';
import { DatePickerShowcase } from './showcases/DatePickerShowcase';
import { SliderShowcase } from './showcases/SliderShowcase';
import { FileUploadShowcase } from './showcases/FileUploadShowcase';
import { ChartShowcase } from './showcases/ChartShowcase';
import { StatsCardShowcase } from './showcases/StatsCardShowcase';
import { SearchShowcase } from './showcases/SearchShowcase';
import { SpinnerShowcase } from './showcases/SpinnerShowcase';
import { MarqueeShowcase } from './showcases/MarqueeShowcase';

export const ComponentPage: React.FC<ComponentPageProps> = ({ id, config, isInspectorMode = false, onBack }) => {

    // --- SHOWCASE ROUTING ---
    if (id === 'buttons') return <ButtonShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'inputs') return <InputShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'cards') return <CardShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'navigation') return <NavigationShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'typography') return <TypographyShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 1
    if (id === 'badges') return <BadgeShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'avatars') return <AvatarShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'lists') return <ListShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'tooltips') return <TooltipShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'dividers') return <DividerShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'dividers') return <DividerShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Selection & Entry
    if (id === 'checkbox') return <CheckboxShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'radio') return <RadioShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (['switch', 'toggles'].includes(id)) return <ToggleShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 2 (Navigation)
    if (id === 'navbar') return <NavbarShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'sidebar') return <SidebarShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'tabs') return <TabsShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'breadcrumbs') return <BreadcrumbShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'dropdown') return <DropdownShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'pagination') return <PaginationShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 2 (Feedback)
    if (id === 'alerts') return <AlertShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'toasts') return <ToastShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'modals') return <ModalShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'progress') return <ProgressShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'popovers') return <PopoverShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'spinners') return <SpinnerShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 2 (Data Display/Entry)
    if (['accordion', 'accordions'].includes(id)) return <AccordionShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'search') return <SearchShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'empty') return <EmptyStateShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 3 (Pro - Organisms)
    if (id === 'datatables') return <TableShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'charts') return <ChartShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'stats') return <StatsCardShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'calendar') return <CalendarShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'kanban') return <KanbanShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 3 (Pro - Forms)
    if (id === 'select') return <SelectShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'datepicker') return <DatePickerShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'datepicker') return <DatePickerShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'sliders') return <SliderShowcase config={config} />;
    if (id === 'fileupload') return <FileUploadShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'fileupload') return <FileUploadShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // Level 3 (Pro - Utilities/Extras)
    if (id === 'treeview') return <TreeShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'command') return <CommandPaletteShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'code') return <CodeBlockShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'tour') return <TourShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'rating') return <RatingShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'share') return <ShareShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'carousel') return <CarouselShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'skeletons') return <SkeletonShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;
    if (id === 'marquee') return <MarqueeShowcase config={config} isInspectorMode={isInspectorMode} onBack={onBack} />;

    // --- BLUEPRINT VIEW (Default) ---
    const getTextureClass = () => {
        switch (config.textureType) {
            case 'noise': return 'bg-noise mix-blend-multiply opacity-40';
            case 'dots': return 'bg-dots opacity-30';
            case 'grid': return 'bg-grid opacity-30';
            case 'diagonal': return 'bg-diagonal opacity-60';
            default: return 'hidden';
        }
    };

    const componentName = id.replace(/-/g, ' ').toUpperCase();

    // Determine which Lab this belongs to for context
    const getLabName = () => {
        const idLower = id.toLowerCase();
        if (['inputs', 'checkbox', 'radio', 'toggles', 'sliders', 'file-upload'].includes(idLower)) return 'The Input Lab';
        if (['data-tables', 'badges', 'tooltips', 'accordions', 'avatars', 'charts', 'stats-cards'].includes(idLower)) return 'The Data Lab';
        if (['toasts', 'modals', 'progress', 'skeletons'].includes(idLower)) return 'The Feedback Lab';
        if (['tabs', 'breadcrumbs', 'sidebar', 'pagination', 'steppers'].includes(idLower)) return 'The Navigation Lab';
        return 'The Pro Lab';
    };

    return (
        <div
            className="w-full h-full overflow-hidden relative flex flex-col text-white"
            style={{
                fontFamily: config.fontFamily
            }}
        >
            {/* Texture Layer - handled globally */}

            {/* Background Grid for Blueprint feel - White low opacity */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-[0.1]"
                style={{
                    backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                }}
            />

            {/* Main Blueprint Content */}
            <div className="flex-1 relative z-10 flex flex-col items-center justify-center p-6">

                <div className="max-w-3xl w-full text-center space-y-8 animate-in fade-in zoom-in-95 duration-300">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white font-mono text-xs font-bold uppercase rounded-full shadow-lg">
                        <PenTool className="w-3 h-3" />
                        {getLabName()}
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-2xl">
                        {componentName}
                    </h1>

                    <p className="text-xl font-medium opacity-60 max-w-lg mx-auto text-white">
                        This component is currently in the <strong>Drafting Phase</strong>.
                        Full physics interactions and code exports will be available in the v3.1 update.
                    </p>

                    {/* Blueprint Placeholder */}
                    <div className="w-full h-64 md:h-96 relative mt-12 group">
                        <NeoCard config={config} variant="surface" className="w-full h-full flex flex-col items-center justify-center border-dashed border-4 opacity-70 hover:opacity-100 transition-opacity">
                            <div className="text-center space-y-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                <Ruler className="w-16 h-16 mx-auto" />
                                <div className="space-y-1">
                                    <div className="font-mono text-sm uppercase font-bold">Spec ID: {id.toUpperCase()}-001</div>
                                    <div className="font-mono text-xs uppercase">Dimensions: Responsive</div>
                                    <div className="font-mono text-xs uppercase">Physics: Pending</div>
                                </div>
                            </div>

                            {/* "Coming Soon" Sticker */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-12 bg-neo-pink text-white text-2xl font-black uppercase px-6 py-2 shadow-[4px_4px_0px_#000] border-2 border-black z-10 whitespace-nowrap">
                                Coming Soon
                            </div>

                        </NeoCard>

                        {/* Hover Actions */}
                        <div className="absolute bottom-8 left-0 w-full flex justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                            <NeoButton config={config} variant="primary" onClick={onBack}>
                                Return to Lab
                            </NeoButton>
                        </div>
                    </div>

                </div>
            </div>

            {/* Footer Spec */}
            <div className="relative z-10 p-6 border-t border-current border-dashed opacity-50 flex justify-between font-mono text-[10px] md:text-xs">
                <div className="flex items-center gap-2"><Construction className="w-3 h-3" /> STATUS: ENGINEERING</div>
                <div>PRIORITY: HIGH</div>
                <div>ETA: SPRINT 42</div>
            </div>

        </div>
    );
};
