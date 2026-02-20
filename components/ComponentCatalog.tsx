
import React, { useState } from 'react';
import { TextureConfig, CatalogItem, Tier } from '../types';
import { NeoCard } from './NeoComponents';
import {
    MousePointer2, Type, Layout, Menu,
    Table, Sidebar, BarChart3, Lock, Hammer, Command,
    MessageSquare, Bell, CreditCard, Code, ArrowRight,
    CheckSquare, MoreHorizontal,
    FileText, Layers, List, Tag, CircleDot, User,
    ChevronDown, TreePine, MoreVertical,
    Calendar, SlidersHorizontal, Upload, Search,
    AlertCircle, Loader2, RefreshCw, Star, Share2,
    CalendarDays, Compass, Kanban, Minus,
    Scroll, Zap, Box, Layers as LayersIcon
} from 'lucide-react';

// NANO IMPORTS
import { NanoButton } from './preview/nanos/NanoButton';
import { NanoInput } from './preview/nanos/NanoInput';
import { NanoTypography } from './preview/nanos/NanoTypography';
import { NanoSelection } from './preview/nanos/NanoSelection';
import { NanoBadge } from './preview/nanos/NanoBadge';
import { NanoDivider } from './preview/nanos/NanoDivider';
import { NanoAvatar } from './preview/nanos/NanoAvatar';
import { NanoTooltip } from './preview/nanos/NanoTooltip';
import { NanoList } from './preview/nanos/NanoList';
import { NanoNavbar } from './preview/nanos/NanoNavbar';
import { NanoSidebar } from './preview/nanos/NanoSidebar';
import { NanoTabs } from './preview/nanos/NanoTabs';
import { NanoBreadcrumbs } from './preview/nanos/NanoBreadcrumbs';
import { NanoDropdown } from './preview/nanos/NanoDropdown';
import { NanoPagination } from './preview/nanos/NanoPagination';
import { NanoTree } from './preview/nanos/NanoTree';
import { NanoAlert } from './preview/nanos/NanoAlert';
import { NanoToast } from './preview/nanos/NanoToast';
import { NanoModal } from './preview/nanos/NanoModal';
import { NanoSpinner } from './preview/nanos/NanoSpinner';
import { NanoProgress } from './preview/nanos/NanoProgress';
import { NanoSearch } from './preview/nanos/NanoSearch';
import { NanoEmptyState } from './preview/nanos/NanoEmptyState';
import { NanoAccordion } from './preview/nanos/NanoAccordion';
import { NanoTable } from './preview/nanos/NanoTable';
import { NanoChart } from './preview/nanos/NanoChart';
import { NanoStats } from './preview/nanos/NanoStats';
import { NanoSelect } from './preview/nanos/NanoSelect';
import { NanoDatePicker } from './preview/nanos/NanoDatePicker';
import { NanoSlider } from './preview/nanos/NanoSlider';
import { NanoFileUpload } from './preview/nanos/NanoFileUpload';
import { NanoCarousel } from './preview/nanos/NanoCarousel';
import { NanoSkeleton } from './preview/nanos/NanoSkeleton';
import { NanoSocial } from './preview/nanos/NanoSocial';
import { NanoCommand } from './preview/nanos/NanoCommand';
import { NanoCode } from './preview/nanos/NanoCode';
import { NanoCalendar } from './preview/nanos/NanoCalendar';
import { NanoTour } from './preview/nanos/NanoTour';
import { NanoKanban } from './preview/nanos/NanoKanban';
import { NanoRating } from './preview/nanos/NanoRating';

const CATALOG_ITEMS: CatalogItem[] = [
    // --- LEVEL 1: BASIC (The Atoms) ---
    {
        id: 'buttons',
        title: 'Buttons',
        description: 'Primary, Secondary, Ghost, and Icon buttons with physics.',
        category: 'Essentials',
        status: 'active',
        icon: MousePointer2,
        level: 'basic'
    },
    {
        id: 'inputs',
        title: 'Inputs',
        description: 'Text fields with floating labels.',
        category: 'Essentials',
        status: 'active',
        icon: Type,
        level: 'basic'
    },
    {
        id: 'typography',
        title: 'Typography',
        description: 'Headings, body text, and rhythm.',
        category: 'Essentials',
        status: 'active',
        icon: Type,
        level: 'basic'
    },
    {
        id: 'checkbox',
        title: 'Selection',
        description: 'Checkboxes, Radios, Switches.',
        category: 'Essentials',
        status: 'active',
        icon: CheckSquare,
        level: 'basic'
    },
    {
        id: 'badges',
        title: 'Badges',
        description: 'Status indicators and tags.',
        category: 'Essentials',
        status: 'active',
        icon: Tag,
        level: 'basic'
    },
    {
        id: 'dividers',
        title: 'Dividers',
        description: 'Horizontal rules and separators.',
        category: 'Essentials',
        status: 'active',
        icon: Minus,
        level: 'basic'
    },
    {
        id: 'avatars',
        title: 'Avatars',
        description: 'User profiles and initials.',
        category: 'Essentials',
        status: 'active',
        icon: User,
        level: 'basic'
    },
    {
        id: 'tooltips',
        title: 'Tooltips',
        description: 'Hover hints and popovers.',
        category: 'Data Display',
        status: 'active',
        icon: CircleDot,
        level: 'basic'
    },
    {
        id: 'lists',
        title: 'Lists',
        description: 'Vertical list groups.',
        category: 'Data Display',
        status: 'active',
        icon: List,
        level: 'basic'
    },

    // --- LEVEL 2: INTERMEDIATE (The Molecules) ---
    {
        id: 'navbar',
        title: 'Navbar',
        description: 'Responsive top navigation.',
        category: 'Navigation',
        status: 'active',
        icon: Menu,
        level: 'intermediate',
        colSpan: 2
    },
    {
        id: 'sidebar',
        title: 'Sidebar',
        description: 'Collapsible drawer navigation.',
        category: 'Navigation',
        status: 'active',
        icon: Sidebar,
        level: 'intermediate',
        colSpan: 2
    },
    {
        id: 'tabs',
        title: 'Tabs',
        description: 'Segmented controls.',
        category: 'Navigation',
        status: 'active',
        icon: Layers,
        level: 'intermediate'
    },
    {
        id: 'breadcrumbs',
        title: 'Breadcrumbs',
        description: 'Path navigation.',
        category: 'Navigation',
        status: 'active',
        icon: MoreHorizontal,
        level: 'intermediate'
    },
    {
        id: 'dropdown',
        title: 'Dropdown',
        description: 'Menus and actions.',
        category: 'Navigation',
        status: 'active',
        icon: ChevronDown,
        level: 'intermediate'
    },
    {
        id: 'alerts',
        title: 'Alerts',
        description: 'Inline notifications.',
        category: 'Feedback',
        status: 'active',
        icon: AlertCircle,
        level: 'intermediate'
    },
    {
        id: 'toasts',
        title: 'Toasts',
        description: 'Stacked patterns.',
        category: 'Feedback',
        status: 'active',
        icon: Bell,
        level: 'intermediate'
    },
    {
        id: 'modals',
        title: 'Modals',
        description: 'Dialogs and overlays.',
        category: 'Feedback',
        status: 'active',
        icon: MessageSquare,
        level: 'intermediate'
    },
    {
        id: 'spinners',
        title: 'Loaders',
        description: 'Indeterminate states.',
        category: 'Feedback',
        status: 'active',
        icon: Loader2,
        level: 'intermediate'
    },
    {
        id: 'progress',
        title: 'Progress',
        description: 'Bars and circles.',
        category: 'Feedback',
        status: 'active',
        icon: RefreshCw,
        level: 'intermediate'
    },
    {
        id: 'search',
        title: 'Search',
        description: 'Input with suggestions.',
        category: 'Data Entry',
        status: 'active',
        icon: Search,
        level: 'intermediate'
    },
    {
        id: 'empty',
        title: 'Empty States',
        description: 'Placeholders.',
        category: 'Data Display',
        status: 'active',
        icon: FileText,
        level: 'intermediate'
    },
    {
        id: 'pagination',
        title: 'Pagination',
        description: 'Multi-page controls.',
        category: 'Navigation',
        status: 'active',
        icon: MoreVertical,
        level: 'intermediate'
    },
    {
        id: 'accordion',
        title: 'Accordion',
        description: 'Collapsible content sections.',
        category: 'Data Display',
        status: 'active',
        icon: ChevronDown,
        level: 'intermediate'
    },

    // --- LEVEL 3: PRO (The Organisms) ---
    {
        id: 'datatables',
        title: 'Data Tables',
        description: 'Sortable, filterable grids with inline editing.',
        category: 'Data Display',
        status: 'active',
        icon: Table,
        level: 'pro',
        colSpan: 2
    },
    {
        id: 'charts',
        title: 'Charts',
        description: 'Data visualization.',
        category: 'Data Display',
        status: 'active',
        icon: BarChart3,
        level: 'pro'
    },
    {
        id: 'stats',
        title: 'Stats Cards',
        description: 'KPI displays.',
        category: 'Data Display',
        status: 'active',
        icon: CreditCard,
        level: 'pro'
    },
    {
        id: 'select',
        title: 'Advanced Select',
        description: 'Multi-select with tags.',
        category: 'Data Entry',
        status: 'active',
        icon: ChevronDown,
        level: 'pro'
    },
    {
        id: 'datepicker',
        title: 'Date Picker',
        description: 'Calendar inputs.',
        category: 'Data Entry',
        status: 'active',
        icon: Calendar,
        level: 'pro'
    },
    {
        id: 'sliders',
        title: 'Range Sliders',
        description: 'Multi-thumb controls.',
        category: 'Data Entry',
        status: 'active',
        icon: SlidersHorizontal,
        level: 'pro'
    },
    {
        id: 'fileupload',
        title: 'File Upload',
        description: 'Drag & drop zones.',
        category: 'Data Entry',
        status: 'active',
        icon: Upload,
        level: 'pro'
    },
    {
        id: 'treeview',
        title: 'Tree View',
        description: 'Nested hierarchy.',
        category: 'Navigation',
        status: 'active',
        icon: TreePine,
        level: 'pro'
    },
    {
        id: 'command',
        title: 'Cmd Palette',
        description: 'Global search.',
        category: 'Advanced',
        status: 'active',
        icon: Command,
        level: 'pro',
        colSpan: 2
    },
    {
        id: 'code',
        title: 'Code Blocks',
        description: 'Syntax highlighting.',
        category: 'Advanced',
        status: 'active',
        icon: Code,
        level: 'pro'
    },
    {
        id: 'calendar',
        title: 'Calendar',
        description: 'Event scheduling.',
        category: 'Advanced',
        status: 'active',
        icon: CalendarDays,
        level: 'pro',
        colSpan: 2
    },
    {
        id: 'tour',
        title: 'Tour',
        description: 'Onboarding flows.',
        category: 'Advanced',
        status: 'active',
        icon: Compass,
        level: 'pro'
    },
    {
        id: 'kanban',
        title: 'Kanban',
        description: 'Task boards.',
        category: 'Advanced',
        status: 'active',
        icon: Kanban,
        level: 'pro',
        colSpan: 2
    },
    {
        id: 'rating',
        title: 'Rating',
        description: 'Star reviews.',
        category: 'Social',
        status: 'active',
        icon: Star,
        level: 'pro'
    },
    {
        id: 'share',
        title: 'Share',
        description: 'Social actions.',
        category: 'Social',
        status: 'active',
        icon: Share2,
        level: 'pro'
    },
    {
        id: 'carousel',
        title: 'Carousel',
        description: 'Image sliders.',
        category: 'Data Display',
        status: 'active',
        icon: Layout,
        level: 'pro'
    },
    {
        id: 'skeletons',
        title: 'Skeletons',
        description: 'Loading states.',
        category: 'Feedback',
        status: 'active',
        icon: Scroll,
        level: 'pro'
    }
];
interface ComponentCatalogProps {
    config: TextureConfig;
    activeLevel: Tier;
    onLevelChange: (level: Tier) => void; // Added setter
    onNavigate: (id: string) => void;
}

// ... CATALOG_ITEMS ...

export const ComponentCatalog: React.FC<ComponentCatalogProps> = ({ config, activeLevel, onLevelChange, onNavigate }) => {

    const getTextureClass = () => {
        switch (config.textureType) {
            case 'noise': return 'bg-noise mix-blend-multiply opacity-40';
            case 'dots': return 'bg-dots opacity-30';
            case 'grid': return 'bg-grid opacity-30';
            case 'diagonal': return 'bg-diagonal opacity-60';
            default: return 'hidden';
        }
    };

    const getNanoComponent = (id: string) => {
        switch (id) {
            case 'buttons': return <NanoButton config={config} />;
            case 'inputs': return <NanoInput config={config} />;
            case 'typography': return <NanoTypography config={config} />;
            case 'checkbox': return <NanoSelection config={config} />;
            case 'badges': return <NanoBadge config={config} />;
            case 'dividers': return <NanoDivider config={config} />;
            case 'avatars': return <NanoAvatar config={config} />;
            case 'tooltips': return <NanoTooltip config={config} />;
            case 'avatars': return <NanoAvatar config={config} />;
            case 'tooltips': return <NanoTooltip config={config} />;
            case 'lists': return <NanoList config={config} />;
            case 'navbar': return <NanoNavbar config={config} />;
            case 'sidebar': return <NanoSidebar config={config} />;
            case 'tabs': return <NanoTabs config={config} />;
            case 'breadcrumbs': return <NanoBreadcrumbs config={config} />;
            case 'dropdown': return <NanoDropdown config={config} />;
            case 'pagination': return <NanoPagination config={config} />;
            case 'treeview': return <NanoTree config={config} />;
            case 'alerts': return <NanoAlert config={config} />;
            case 'toasts': return <NanoToast config={config} />;
            case 'modals': return <NanoModal config={config} />;
            case 'spinners': return <NanoSpinner config={config} />;
            case 'progress': return <NanoProgress config={config} />;
            case 'search': return <NanoSearch config={config} />;
            case 'empty': return <NanoEmptyState config={config} />;
            case 'accordion': return <NanoAccordion config={config} />;
            case 'datatables': return <NanoTable config={config} />;
            case 'charts': return <NanoChart config={config} />;
            case 'stats': return <NanoStats config={config} />;
            case 'select': return <NanoSelect config={config} />;
            case 'datepicker': return <NanoDatePicker config={config} />;
            case 'sliders': return <NanoSlider config={config} />;
            case 'fileupload': return <NanoFileUpload config={config} />;
            case 'carousel': return <NanoCarousel config={config} />;
            case 'skeletons': return <NanoSkeleton config={config} />;
            case 'share': return <NanoSocial config={config} />;
            case 'command': return <NanoCommand config={config} />;
            case 'code': return <NanoCode config={config} />;
            case 'calendar': return <NanoCalendar config={config} />;
            case 'tour': return <NanoTour config={config} />;
            case 'kanban': return <NanoKanban config={config} />;
            case 'rating': return <NanoRating config={config} />;
            default: return null;
        }
    };

    // Filter items based on active level
    const visibleItems = CATALOG_ITEMS.filter(item => item.level === activeLevel);

    return (
        <div
            className="w-full h-full overflow-y-auto relative no-scrollbar"
            style={{
                fontFamily: config.fontFamily
            }}
        >
            {/* Texture Layer - now handled by App.tsx globally, but we keep local texture if needed, forcing transparent bg */}
            <div className={`absolute inset-0 pointer-events-none z-0 ${getTextureClass()}`} />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-24">

                {/* Sleek Level Switcher */}
                <div className="sticky top-4 z-50 flex justify-center mb-16">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-1.5 rounded-full shadow-2xl flex gap-1">
                        {(['basic', 'intermediate', 'pro'] as Tier[]).map((level) => (
                            <button
                                key={level}
                                onClick={() => onLevelChange(level)}
                                className={`
                                    px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all
                                    flex items-center gap-2
                                    ${activeLevel === level
                                        ? 'bg-white text-black shadow-lg shadow-white/20 transform scale-105'
                                        : 'text-white/60 hover:text-white hover:bg-white/10'}
                                `}
                            >
                                {level === 'basic' && <Box className="w-3 h-3" />}
                                {level === 'intermediate' && <LayersIcon className="w-3 h-3" />}
                                {level === 'pro' && <Zap className="w-3 h-3" />}
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dynamic Content Area */}
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 key={activeLevel}">

                    {/* Intro Text per Level */}
                    <div className="mb-8 opacity-80 font-medium max-w-2xl text-white/90">
                        {activeLevel === 'basic' && "The atomic building blocks of any interface. Essential, foundational, and robust."}
                        {activeLevel === 'intermediate' && "Molecular structures that organize content, guide navigation, and provide feedback."}
                        {activeLevel === 'pro' && "Complex organisms and specialized tools for data-heavy, professional applications."}
                    </div>

                    <div className={`grid gap-6 ${activeLevel === 'basic' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' :
                        activeLevel === 'intermediate' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                        }`}>
                        {visibleItems.map(item => {
                            const Nano = getNanoComponent(item.id);
                            return (
                                <div
                                    key={item.id}
                                    className={`
                                        relative group cursor-pointer
                                        ${item.colSpan === 2 ? 'md:col-span-2' : ''}
                                    `}
                                    onClick={() => onNavigate(item.id)}
                                >
                                    <NeoCard
                                        config={config}
                                        variant="surface"
                                        className={`
                                            h-full flex flex-col justify-between transition-all duration-300
                                            ${Nano ? 'p-0 min-h-[200px]' : (activeLevel === 'basic' ? 'p-6 min-h-[160px]' : 'p-8 min-h-[240px]')}
                                            hover:-translate-y-2 hover:shadow-xl overflow-hidden
                                        `}
                                    >
                                        {Nano ? (
                                            <>
                                                <div className="flex-1 relative bg-white/5 flex items-center justify-center overflow-hidden min-h-[140px] group-hover:bg-white/10 transition-colors">
                                                    {Nano}
                                                </div>
                                                <div className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-md">
                                                    <div className="flex justify-between items-center">
                                                        <h3 className="font-black uppercase text-sm leading-none text-white">{item.title}</h3>
                                                        <item.icon className="w-4 h-4 opacity-40 text-white" />
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                {/* Card Header */}
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className={`
                                                        flex items-center justify-center rounded-xl border border-white/10
                                                        ${activeLevel === 'basic' ? 'w-10 h-10' : 'w-14 h-14'}
                                                        bg-white/5 text-white shadow-inner
                                                    `}>
                                                        <item.icon className={activeLevel === 'basic' ? 'w-5 h-5' : 'w-7 h-7'} />
                                                    </div>

                                                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity -rotate-45 text-white" />

                                                </div>

                                                {/* Card Content */}
                                                <div>
                                                    <h3 className={`font-black uppercase leading-none mb-2 text-white ${activeLevel === 'basic' ? 'text-lg' : 'text-2xl'}`}>
                                                        {item.title}
                                                    </h3>
                                                    {activeLevel !== 'basic' && (
                                                        <p className="text-sm font-medium text-white/60 leading-snug">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </>
                                        )}

                                        {/* Development Badge */}
                                        {item.status === 'soon' && (
                                            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                                <div className="bg-black text-white px-3 py-1 font-bold uppercase text-[10px] transform -rotate-6 shadow-lg">
                                                    Coming Soon
                                                </div>
                                            </div>
                                        )}

                                    </NeoCard>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer Tease */}
                <div className="mt-32 pt-12 border-t border-white/10 text-center opacity-40 text-white">
                    <p className="font-mono text-sm uppercase">KnowYourUI Version 3.0 // Expanding Weekly</p>
                </div>
            </div>
        </div>
    );
};
