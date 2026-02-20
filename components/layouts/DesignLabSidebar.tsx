import React from 'react';
import {
    Palette, Type, Grid, Box, Layers, ToggleLeft, CreditCard, Menu, MousePointer2, Monitor,
    // Data Display
    Tag, User, List, MessageSquare, Table, ChevronDown,
    // Feedback
    Bell, Loader, Frame, AlertTriangle,
    // Advanced Inputs
    ChevronsUpDown, Sliders, Calendar, Upload,
    // Utils & Layout
    Minus, Command, Image, Code
} from 'lucide-react';

interface DesignLabSidebarProps {
    currentView: string;
    onNavigate: (id: string) => void;
}

const NavItem = ({ id, label, icon: Icon, currentView, onNavigate }: { id: string; label: string; icon: any; currentView: string; onNavigate: (id: string) => void }) => (
    <button
        onClick={() => onNavigate(id)}
        className={`
            w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors group
            ${currentView === id
                ? 'bg-blue-600/10 text-blue-500 border border-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-[#1a2632]'}
        `}
    >
        <Icon size={18} className={currentView === id ? 'fill-current' : 'group-hover:text-blue-500 transition-colors'} />
        {label}
    </button>
);

const SectionHeader = ({ label }: { label: string }) => (
    <div className="px-3 py-2 mt-4 mb-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
    </div>
);

export const DesignLabSidebar: React.FC<DesignLabSidebarProps> = ({ currentView, onNavigate }) => {

    return (
        <div className="flex flex-col gap-0.5">
            <NavItem id="home" label="Overview" icon={Grid} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="template" label="Template Showcase" icon={Monitor} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Foundation" />
            <NavItem id="colors" label="Colors" icon={Palette} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="typography" label="Typography" icon={Type} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="icons" label="Iconography" icon={Grid} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Components" />
            <NavItem id="buttons" label="Buttons" icon={MousePointer2} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="inputs" label="Inputs" icon={Type} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="cards" label="Cards" icon={CreditCard} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="navigation" label="Navigation" icon={Menu} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Data Display" />
            <NavItem id="badges" label="Badges" icon={Tag} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="avatars" label="Avatars" icon={User} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="lists" label="Lists" icon={List} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="tooltips" label="Tooltips" icon={MessageSquare} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="datatables" label="Tables" icon={Table} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="accordion" label="Accordions" icon={ChevronDown} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="stats" label="Stats Cards" icon={Box} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Feedback" />
            <NavItem id="modals" label="Modals" icon={Layers} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="alerts" label="Alerts" icon={AlertTriangle} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="toasts" label="Toasts" icon={Bell} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="progress" label="Progress" icon={Loader} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="spinners" label="Spinners" icon={Loader} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="skeletons" label="Skeletons" icon={Frame} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Selection & Entry" />
            <NavItem id="checkbox" label="Checkboxes" icon={Box} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="toggles" label="Toggles" icon={ToggleLeft} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="select" label="Select" icon={ChevronsUpDown} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="sliders" label="Sliders" icon={Sliders} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="datepicker" label="Date Picker" icon={Calendar} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="fileupload" label="File Upload" icon={Upload} currentView={currentView} onNavigate={onNavigate} />

            <SectionHeader label="Utils & Layout" />
            <NavItem id="dividers" label="Dividers" icon={Minus} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="command" label="Command Palette" icon={Command} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="carousel" label="Carousel" icon={Image} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="marquee" label="Marquee" icon={Minus} currentView={currentView} onNavigate={onNavigate} />
            <NavItem id="code" label="Code Block" icon={Code} currentView={currentView} onNavigate={onNavigate} />
        </div>
    );
};
