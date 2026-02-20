import React, { useState } from 'react';
import { TextureConfig, FontFamily } from '../../types';
import { NeoCard } from '../NeoComponents';
import { NeoButton } from '../preview/NeoButton';
import { NeoTypography } from '../preview/NeoTypography';
import { NeoBadge } from '../preview/NeoBadge';
import { NeoInput } from '../preview/NeoInput';
import { NeoStatsCard } from '../preview/NeoStatsCard';
import { NeoChart } from '../preview/NeoChart';
import { NeoTabs } from '../preview/NeoTabs';
import { NeoAvatar } from '../preview/NeoAvatar';
import { NeoProgress } from '../preview/NeoProgress';
import { NeoSlider } from '../preview/NeoSlider';
import { NeoTable } from '../preview/NeoTable';
import { NeoAccordion } from '../preview/NeoAccordion';
import { NeoCarousel } from '../preview/NeoCarousel';
import { NeoMarquee } from '../preview/NeoMarquee';
import { NeoTooltip } from '../preview/NeoTooltip';
import { NeoDivider } from '../preview/NeoDivider';
import { NeoBreadcrumbs } from '../preview/NeoBreadcrumbs';
import { NeoRating, NeoShare } from '../preview/NeoSocial';
import { NeoNavbar } from '../preview/NeoNavbar';
import { NeoSidebar } from '../preview/NeoSidebar';
import { NeoTree } from '../preview/NeoTree';
import { NeoList } from '../preview/NeoList';
import { NeoSelect } from '../preview/NeoSelect';
import { NeoCheckbox } from '../preview/NeoCheckbox';
import { NeoSwitch } from '../preview/NeoSwitch';
import { NeoSearch } from '../preview/NeoSearch';
import { NeoSkeleton } from '../preview/NeoSkeleton';
import { NeoEmptyState } from '../preview/NeoEmptyState';
import { NeoAlert } from '../preview/NeoAlert';
import { NeoModal } from '../preview/NeoModal';
import { NeoFileUpload } from '../preview/NeoFileUpload';
import { NeoDropdown } from '../preview/NeoDropdown';
import { NeoPagination } from '../preview/NeoPagination';
import { NeoRadio } from '../preview/NeoRadio';
import { NeoDatePicker } from '../preview/NeoDatePicker';
import { NeoPopover } from '../preview/NeoPopover';
import { InspectableItem } from '../InspectableItem';
import {
    ArrowLeft, ArrowUpRight, BarChart3, ShoppingCart, FolderKanban,
    DollarSign, Users, TrendingUp, ShoppingBag, Calendar, Download,
    RefreshCw, CreditCard, Package, Activity, Zap, Shield, Globe,
    Check, Rocket, Star, Mail, Heart, Eye, MessageSquare, Clock,
    FolderOpen, FileText, Settings, Bell, Search, Plus, Inbox
} from 'lucide-react';

interface TemplateLandingPageProps {
    config: TextureConfig;
    setConfig: (config: TextureConfig | ((prev: TextureConfig) => TextureConfig)) => void;
}

const TEMPLATES = [
    {
        id: 'analytics',
        title: 'Analytics Dashboard',
        description: 'Revenue metrics, user analytics, performance charts, and data tables.',
        icon: BarChart3,
        gradient: 'from-blue-500 to-cyan-500',
        tags: ['Stats', 'Charts', 'Tables', 'Progress', 'Tabs'],
    },
    {
        id: 'landing',
        title: 'Marketing Landing Page',
        description: 'Hero sections, feature grids, testimonials, FAQ, and newsletter.',
        icon: Rocket,
        gradient: 'from-purple-500 to-pink-500',
        tags: ['Carousel', 'Accordion', 'Marquee', 'Social'],
    },
    {
        id: 'project',
        title: 'Project Management App',
        description: 'Sidebar navigation, file trees, forms, modals, and task boards.',
        icon: FolderKanban,
        gradient: 'from-emerald-500 to-teal-500',
        tags: ['Sidebar', 'Tree', 'Modal', 'Select', 'Forms'],
    },
];

export const TemplateLandingPage: React.FC<TemplateLandingPageProps> = ({ config, setConfig }) => {
    const [activeTemplate, setActiveTemplate] = useState<string | null>(null);

    if (activeTemplate) {
        const TemplateComponent = {
            analytics: AnalyticsDashboard,
            landing: MarketingLandingPage,
            project: ProjectManagementApp,
        }[activeTemplate] || AnalyticsDashboard;

        return (
            <div className="w-full h-full overflow-y-auto no-scrollbar">
                <div className="sticky top-0 z-20 px-6 py-3 bg-[#0c1218]/80 backdrop-blur-md border-b border-white/5">
                    <button
                        onClick={() => setActiveTemplate(null)}
                        className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                    >
                        <ArrowLeft size={16} /> Back to Templates
                    </button>
                </div>
                <TemplateComponent key={activeTemplate} config={config} />
            </div>
        );
    }

    return (
        <div className="w-full h-full overflow-y-auto no-scrollbar">
            <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-black text-white tracking-tight">
                        Template <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Showcase</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        See all 39 components in action. Each template uses a unique set of components, fully themed by your current design config.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TEMPLATES.map((tmpl) => (
                        <button
                            key={tmpl.id}
                            onClick={() => setActiveTemplate(tmpl.id)}
                            className="group text-left relative rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <div className={`h-32 bg-gradient-to-br ${tmpl.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                            <div className="absolute top-8 left-1/2 -translate-x-1/2">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tmpl.gradient} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                                    <tmpl.icon size={28} className="text-white" />
                                </div>
                            </div>
                            <div className="p-6 pt-8 space-y-3">
                                <h3 className="text-white font-bold text-lg">{tmpl.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{tmpl.description}</p>
                                <div className="flex gap-2 flex-wrap pt-1">
                                    {tmpl.tags.map(tag => (
                                        <span key={tag} className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-white/10 text-slate-300">{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                                <span className="text-white font-bold text-sm flex items-center gap-1">
                                    Open Template <ArrowUpRight size={14} />
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="text-center space-y-4 pt-8">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Try different vibes</p>
                    <div className="flex justify-center gap-2 flex-wrap">
                        {[
                            { id: 'dark', label: '🌑 Dark', ds: 'material-3', bg: '#050505', surf: '#1A1A1A', pri: '#BB86FC', txt: '#FFFFFF', card: 'material-3', font: 'Inter', br: 12 },
                            { id: 'brutal', label: '🎨 Brutalist', ds: 'neo-brutal', bg: '#FBFFD7', surf: '#FFFFFF', pri: '#FD4D94', txt: '#000000', card: 'brutal', font: 'Space Grotesk', br: 0 },
                            { id: 'glass', label: '💎 Glass', ds: 'glassmorphism', bg: '#050510', surf: '#101025', pri: '#44FFFF', txt: '#FFFFFF', card: 'glass-frosted', font: 'Outfit', br: 16 },
                            { id: 'minimal', label: '🏢 Minimal', ds: 'flat', bg: '#FFFFFF', surf: '#F3F4F6', pri: '#000000', txt: '#000000', card: 'soft', font: 'Inter', br: 8 },
                        ].map(p => (
                            <button
                                key={p.id}
                                onClick={() => setConfig(prev => ({
                                    ...prev,
                                    designSystem: p.ds as any,
                                    colors: { ...prev.colors, background: p.bg, surface: p.surf, primary: p.pri, text: p.txt },
                                    cardStyle: p.card as any,
                                    fontFamily: p.font as FontFamily,
                                    borderRadius: p.br,
                                }))}
                                className="px-4 py-2 rounded-full text-xs font-bold transition-all hover:scale-105 active:scale-95 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// ══════════════════════════════════════════════════════════════════
// TEMPLATE 1: ANALYTICS DASHBOARD
// Components: Card, StatsCard, Chart, Tabs, Table, Progress, Avatar,
//             Slider, Input, Badge, Button, Typography, Pagination
// ══════════════════════════════════════════════════════════════════
const AnalyticsDashboard: React.FC<{ config: TextureConfig }> = ({ config }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [filterVal, setFilterVal] = useState(70);
    const [tablePage, setTablePage] = useState(1);

    const chartData = [
        { label: 'Mon', value: 45, color: config.colors.primary },
        { label: 'Tue', value: 72 }, { label: 'Wed', value: 58 },
        { label: 'Thu', value: 90 }, { label: 'Fri', value: 65 },
        { label: 'Sat', value: 85 }, { label: 'Sun', value: 40 },
    ];

    const orders = [
        { id: '#4821', customer: 'Sarah Chen', amount: '$249.00', status: 'Completed', time: '2 min ago' },
        { id: '#4820', customer: 'James Wilson', amount: '$89.50', status: 'Processing', time: '15 min ago' },
        { id: '#4819', customer: 'Emily Davis', amount: '$1,200.00', status: 'Shipped', time: '1 hr ago' },
        { id: '#4818', customer: 'Marcus Lee', amount: '$45.00', status: 'Pending', time: '3 hrs ago' },
        { id: '#4817', customer: 'Anna Novak', amount: '$567.00', status: 'Completed', time: '5 hrs ago' },
    ];

    const statusVariant = (s: string) => {
        switch (s) { case 'Completed': return 'success'; case 'Processing': return 'warning'; case 'Shipped': return 'info'; default: return 'neutral'; }
    };

    return (
        <div className="p-6 space-y-6" style={{ fontFamily: config.fontFamily, color: config.colors.text }}>
            <div className="flex items-center justify-between">
                <div>
                    <NeoTypography config={config} variant="h2" className="text-2xl font-bold">Dashboard</NeoTypography>
                    <NeoTypography config={config} variant="body" className="opacity-50 text-sm mt-1">Welcome back! Here's what's happening.</NeoTypography>
                </div>
                <div className="flex items-center gap-3">
                    <InspectableItem component="NeoButton" componentProps={{ variant: 'surface', size: 's' }} childrenText="Last 7 Days" config={config} label="Surface Button">
                        <NeoButton config={config} variant="surface" size="s"><Calendar size={14} className="mr-1.5" /> Last 7 Days</NeoButton>
                    </InspectableItem>
                    <InspectableItem component="NeoButton" componentProps={{ variant: 'primary', size: 's' }} childrenText="Refresh" config={config} label="Primary Button">
                        <NeoButton config={config} variant="primary" size="s"><RefreshCw size={14} className="mr-1.5" /> Refresh</NeoButton>
                    </InspectableItem>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Revenue', value: '$48,295', trend: 12.5 }} config={config} label="Stats Card — Revenue">
                    <NeoStatsCard config={config} title="Revenue" value="$48,295" trend={12.5} sparklineData={[20, 35, 28, 45, 52, 48, 60]} icon={<DollarSign size={18} />} />
                </InspectableItem>
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Users', value: '2,845', trend: 8.2 }} config={config} label="Stats Card — Users">
                    <NeoStatsCard config={config} title="Users" value="2,845" trend={8.2} sparklineData={[30, 40, 35, 55, 45, 50, 65]} icon={<Users size={18} />} />
                </InspectableItem>
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Conversion', value: '3.6%', trend: -2.1 }} config={config} label="Stats Card — Conversion">
                    <NeoStatsCard config={config} title="Conversion" value="3.6%" trend={-2.1} sparklineData={[45, 42, 38, 40, 35, 37, 33]} icon={<TrendingUp size={18} />} />
                </InspectableItem>
                <InspectableItem component="NeoStatsCard" componentProps={{ title: 'Orders', value: '1,234', trend: 15.3 }} config={config} label="Stats Card — Orders">
                    <NeoStatsCard config={config} title="Orders" value="1,234" trend={15.3} sparklineData={[15, 25, 30, 40, 55, 45, 70]} icon={<ShoppingBag size={18} />} />
                </InspectableItem>
            </div>

            <NeoTabs config={config} items={[{ value: 'overview', label: 'Overview' }, { value: 'analytics', label: 'Analytics' }, { value: 'reports', label: 'Reports' }]} value={activeTab} onChange={setActiveTab} variant="underline" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <NeoCard config={config} variant="surface" className="lg:col-span-2 p-0 overflow-hidden">
                    <div className="p-5 border-b" style={{ borderColor: config.colors.text + '10' }}>
                        <div className="flex items-center justify-between">
                            <NeoTypography config={config} variant="h4" className="font-bold text-base">Revenue</NeoTypography>
                            <InspectableItem component="NeoBadge" componentProps={{ variant: 'success', status: 'solid' }} childrenText="+12.5%" config={config} label="Success Badge">
                                <NeoBadge config={config} variant="success" status="solid">+12.5%</NeoBadge>
                            </InspectableItem>
                        </div>
                    </div>
                    <div className="p-5 h-64">
                        <NeoChart config={config} data={chartData} type="bar" showLegend showTooltip />
                    </div>
                </NeoCard>

                <NeoCard config={config} variant="surface" className="p-5 space-y-5">
                    <NeoTypography config={config} variant="h4" className="font-bold text-base">Quick Filters</NeoTypography>
                    <div>
                        <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">Threshold</label>
                        <NeoSlider config={config} value={filterVal} onChange={setFilterVal} min={0} max={100} showTicks step={25} />
                    </div>
                    <InspectableItem component="NeoInput" componentProps={{ placeholder: 'Search results...' }} config={config} label="Input Field">
                        <NeoInput config={config} placeholder="Search results..." />
                    </InspectableItem>
                    <div className="pt-3 border-t" style={{ borderColor: config.colors.text + '10' }}>
                        <div className="flex -space-x-2">
                            {['SC', 'JW', 'ED', 'ML'].map((init, i) => <NeoAvatar key={i} config={config} initials={init} size="s" />)}
                        </div>
                    </div>
                </NeoCard>
            </div>

            <NeoCard config={config} variant="surface" className="overflow-hidden p-0">
                <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: config.colors.text + '10' }}>
                    <NeoTypography config={config} variant="h4" className="font-bold text-base">Recent Orders</NeoTypography>
                    <InspectableItem component="NeoButton" componentProps={{ variant: 'link', size: 'xs' }} childrenText="View All" config={config} label="Link Button">
                        <NeoButton config={config} variant="link" size="xs">View All <ArrowUpRight size={12} className="ml-1" /></NeoButton>
                    </InspectableItem>
                </div>
                <NeoTable
                    config={config}
                    columns={[
                        { key: 'id', header: 'Order' },
                        { key: 'customer', header: 'Customer' },
                        { key: 'amount', header: 'Amount' },
                        { key: 'status', header: 'Status', render: (row: any) => <NeoBadge config={config} variant={statusVariant(row.status) as any} status="outline">{row.status}</NeoBadge> },
                        { key: 'time', header: 'Time' },
                    ]}
                    data={orders}
                />
            </NeoCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <NeoCard config={config} variant="surface" className="p-5 space-y-4">
                    <NeoTypography config={config} variant="h4" className="font-bold text-base">Monthly Goals</NeoTypography>
                    {[{ label: 'Revenue', value: 78 }, { label: 'Users', value: 92 }, { label: 'Retention', value: 64 }].map(g => (
                        <div key={g.label} className="space-y-1.5">
                            <div className="flex justify-between text-xs"><span className="opacity-70">{g.label}</span><span className="font-bold">{g.value}%</span></div>
                            <InspectableItem component="NeoProgress" componentProps={{ value: g.value }} config={config} label={`Progress — ${g.label}`}>
                                <NeoProgress config={config} value={g.value} />
                            </InspectableItem>
                        </div>
                    ))}
                </NeoCard>
                <NeoCard config={config} variant="surface" className="p-5 space-y-4">
                    <NeoTypography config={config} variant="h4" className="font-bold text-base">Activity</NeoTypography>
                    {[
                        { icon: CreditCard, text: 'Payment from Sarah C.', time: '2m', color: '#10b981' },
                        { icon: Users, text: 'New user: james@acme.io', time: '15m', color: config.colors.primary },
                        { icon: Package, text: 'Order #4819 shipped', time: '1h', color: '#8b5cf6' },
                        { icon: Activity, text: 'Health check passed', time: '3h', color: '#f59e0b' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: item.color + '15' }}>
                                <item.icon size={14} style={{ color: item.color }} />
                            </div>
                            <div><p className="text-sm font-medium">{item.text}</p><p className="text-xs opacity-30">{item.time} ago</p></div>
                        </div>
                    ))}
                </NeoCard>
            </div>
            <div className="flex justify-center">
                <NeoPagination config={config} currentPage={tablePage} totalPages={5} onPageChange={setTablePage} />
            </div>
        </div>
    );
};

// ══════════════════════════════════════════════════════════════════
// TEMPLATE 2: MARKETING LANDING PAGE
// Components: Typography, Button, Badge, Card, Accordion, Carousel,
//             Marquee, Tooltip, Divider, Breadcrumbs, Rating, Share,
//             Input, Avatar, Progress
// ══════════════════════════════════════════════════════════════════
const MarketingLandingPage: React.FC<{ config: TextureConfig }> = ({ config }) => {
    const [rating, setRating] = useState(4);

    return (
        <div className="w-full" style={{ fontFamily: config.fontFamily, color: config.colors.text }}>

            {/* Breadcrumbs */}
            <div className="px-8 py-4">
                <NeoBreadcrumbs config={config} items={[{ label: 'Home', href: '#' }, { label: 'Products', href: '#' }, { label: 'Pro Suite' }]} />
            </div>

            <NeoDivider config={config} />

            {/* Hero */}
            <section className="text-center py-20 px-8 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl mx-auto">
                    <InspectableItem component="NeoBadge" componentProps={{ variant: 'info', status: 'outline' }} childrenText="🚀 Now Available" config={config} label="Info Badge">
                        <NeoBadge config={config} variant="info" status="outline">🚀 Now Available</NeoBadge>
                    </InspectableItem>
                    <NeoTypography config={config} variant="h1" className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                        Build <span style={{ color: config.colors.primary }}>Beautiful</span> Products Faster
                    </NeoTypography>
                    <NeoTypography config={config} variant="lead" className="text-lg opacity-60">
                        The all-in-one design system that adapts to your brand. Ship pixel-perfect interfaces without the hassle.
                    </NeoTypography>
                    <div className="flex gap-4 mt-4">
                        <InspectableItem component="NeoButton" componentProps={{ variant: 'primary', size: 'l' }} childrenText="Get Started Free" config={config} label="Primary Button Large">
                            <NeoButton config={config} variant="primary" size="l">Get Started Free</NeoButton>
                        </InspectableItem>
                        <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary', size: 'l' }} childrenText="Watch Demo" config={config} label="Secondary Button Large">
                            <NeoButton config={config} variant="secondary" size="l">Watch Demo</NeoButton>
                        </InspectableItem>
                    </div>
                </div>
            </section>

            {/* Marquee — trusted by */}
            <div className="py-6 opacity-40">
                <NeoMarquee config={config} speed={30} pauseOnHover>
                    {['Vercel', 'Stripe', 'Linear', 'Supabase', 'Notion', 'Figma', 'GitHub', 'Slack'].map(b => (
                        <span key={b} className="text-xl font-black uppercase tracking-widest mx-8">{b}</span>
                    ))}
                </NeoMarquee>
            </div>

            <NeoDivider config={config} className="my-8" />

            {/* Features — cards */}
            <section className="px-8 py-16 max-w-5xl mx-auto">
                <NeoTypography config={config} variant="h2" className="text-3xl font-bold text-center mb-12">
                    Everything you need
                </NeoTypography>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: 'Lightning Fast', icon: Zap, desc: 'Zero-runtime CSS. Instant renders.' },
                        { title: 'Rock Solid', icon: Shield, desc: 'Enterprise security baked in.' },
                        { title: 'Global Scale', icon: Globe, desc: '35+ edge regions worldwide.' },
                    ].map((f, i) => (
                        <InspectableItem key={i} component="NeoCard" componentProps={{ variant: 'surface' }} config={config} label={`Card — ${f.title}`}>
                            <NeoCard config={config} variant="surface" className="p-8">
                                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6" style={{ backgroundColor: config.colors.primary + '15' }}>
                                    <f.icon size={24} style={{ color: config.colors.primary }} />
                                </div>
                                <NeoTypography config={config} variant="h3" className="text-xl font-bold mb-2">{f.title}</NeoTypography>
                                <NeoTypography config={config} variant="body" className="opacity-60">{f.desc}</NeoTypography>
                            </NeoCard>
                        </InspectableItem>
                    ))}
                </div>
            </section>

            {/* Testimonials — Carousel */}
            <section className="px-8 py-16 max-w-4xl mx-auto">
                <NeoTypography config={config} variant="h2" className="text-3xl font-bold text-center mb-8">What people say</NeoTypography>
                <NeoCarousel
                    config={config}
                    items={[
                        <NeoCard config={config} variant="surface" className="p-8 text-center">
                            <div className="flex justify-center mb-4"><NeoAvatar config={config} initials="AC" size="l" /></div>
                            <NeoTypography config={config} variant="body" className="text-lg italic mb-4">"This completely changed how we build products. Saved us months."</NeoTypography>
                            <NeoTypography config={config} variant="h4" className="font-bold">Alex Carr</NeoTypography>
                            <NeoTypography config={config} variant="body" className="opacity-40 text-sm">CEO at TechFlow</NeoTypography>
                        </NeoCard>,
                        <NeoCard config={config} variant="surface" className="p-8 text-center">
                            <div className="flex justify-center mb-4"><NeoAvatar config={config} initials="MR" size="l" /></div>
                            <NeoTypography config={config} variant="body" className="text-lg italic mb-4">"The theming is incredible. Our brand consistency improved 200%."</NeoTypography>
                            <NeoTypography config={config} variant="h4" className="font-bold">Maria Rodriguez</NeoTypography>
                            <NeoTypography config={config} variant="body" className="opacity-40 text-sm">Design Lead at Acme</NeoTypography>
                        </NeoCard>,
                        <NeoCard config={config} variant="surface" className="p-8 text-center">
                            <div className="flex justify-center mb-4"><NeoAvatar config={config} initials="JK" size="l" /></div>
                            <NeoTypography config={config} variant="body" className="text-lg italic mb-4">"Best component library I've ever worked with. Hands down."</NeoTypography>
                            <NeoTypography config={config} variant="h4" className="font-bold">Jake Kim</NeoTypography>
                            <NeoTypography config={config} variant="body" className="opacity-40 text-sm">Eng at StartupX</NeoTypography>
                        </NeoCard>,
                    ]}
                />
            </section>

            {/* Rating + Share */}
            <section className="px-8 py-8 max-w-md mx-auto text-center space-y-4">
                <NeoTypography config={config} variant="h4" className="font-bold">Rate this product</NeoTypography>
                <div className="flex justify-center">
                    <NeoRating config={config} value={rating} onChange={setRating} />
                </div>
                <div className="flex justify-center">
                    <NeoTooltip config={config} content="Share with your friends!">
                        <NeoShare config={config} />
                    </NeoTooltip>
                </div>
            </section>

            <NeoDivider config={config} className="my-8" />

            {/* FAQ — Accordion */}
            <section className="px-8 py-16 max-w-3xl mx-auto">
                <NeoTypography config={config} variant="h2" className="text-3xl font-bold text-center mb-8">FAQ</NeoTypography>
                <NeoAccordion
                    config={config}
                    items={[
                        { id: '1', title: 'Is there a free plan?', content: 'Yes! Our Starter plan is completely free with generous limits.' },
                        { id: '2', title: 'Can I change themes later?', content: 'Absolutely. Switch themes at any time — it updates across your entire application.' },
                        { id: '3', title: 'Do you offer enterprise support?', content: 'Yes — dedicated account managers, SLA, SSO, and custom integrations.' },
                        { id: '4', title: 'What frameworks are supported?', content: 'Works with React, Vue, Svelte, and any framework supporting CSS-in-JS.' },
                    ]}
                    variant="bordered"
                />
            </section>

            {/* Pricing — condensed */}
            <section className="px-8 py-16 max-w-4xl mx-auto text-center">
                <NeoTypography config={config} variant="h2" className="text-3xl font-bold mb-8">Simple Pricing</NeoTypography>
                <div className="grid md:grid-cols-3 gap-6 items-end">
                    {[
                        { name: 'Starter', price: '$0', features: ['1 Project', 'Community'] },
                        { name: 'Pro', price: '$29', features: ['Unlimited', 'Priority Support', 'Analytics'], popular: true },
                        { name: 'Enterprise', price: 'Custom', features: ['SSO', 'SLA', 'Dedicated'] },
                    ].map(plan => (
                        <NeoCard key={plan.name} config={config} variant={plan.popular ? 'primary' : 'surface'} className={`p-8 flex flex-col gap-4 ${plan.popular ? 'scale-105 z-10 border-2' : ''}`} style={plan.popular ? { borderColor: config.colors.primary } : {}}>
                            <NeoTypography config={config} variant="h4" className="uppercase opacity-50 font-bold">{plan.name}</NeoTypography>
                            <div className="text-4xl font-black" style={{ fontFamily: config.fontFamily }}>{plan.price}</div>
                            <ul className="space-y-2 text-left flex-1">
                                {plan.features.map(f => <li key={f} className="flex items-center gap-2 text-sm opacity-80"><Check size={14} className="text-green-400" /> {f}</li>)}
                            </ul>
                            <InspectableItem component="NeoButton" componentProps={{ variant: plan.popular ? 'primary' : 'surface' }} childrenText={`Choose ${plan.name}`} config={config} label={`${plan.name} CTA`}>
                                <NeoButton config={config} variant={plan.popular ? 'primary' : 'surface'} className="w-full">Choose {plan.name}</NeoButton>
                            </InspectableItem>
                        </NeoCard>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="px-8 py-16 max-w-xl mx-auto text-center space-y-6">
                <NeoTypography config={config} variant="h3" className="text-2xl font-bold">Stay in the loop</NeoTypography>
                <div className="flex gap-3">
                    <div className="flex-1">
                        <InspectableItem component="NeoInput" componentProps={{ placeholder: 'your@email.com' }} config={config} label="Email Input">
                            <NeoInput config={config} placeholder="your@email.com" />
                        </InspectableItem>
                    </div>
                    <InspectableItem component="NeoButton" componentProps={{ variant: 'primary' }} childrenText="Subscribe" config={config} label="Subscribe Button">
                        <NeoButton config={config} variant="primary">Subscribe</NeoButton>
                    </InspectableItem>
                </div>
            </section>
        </div>
    );
};

// ══════════════════════════════════════════════════════════════════
// TEMPLATE 3: PROJECT MANAGEMENT APP
// Components: Navbar, Sidebar, Tree, List, Select, Checkbox, Switch,
//             Search, Skeleton, EmptyState, Alert, Modal, FileUpload,
//             Dropdown, DatePicker, Radio, Popover, Card, Typography,
//             Button, Badge, Avatar, Divider
// ══════════════════════════════════════════════════════════════════
const ProjectManagementApp: React.FC<{ config: TextureConfig }> = ({ config }) => {
    const [selectedFile, setSelectedFile] = useState<string | undefined>('app-tsx');
    const [modalOpen, setModalOpen] = useState(false);
    const [privacy, setPrivacy] = useState('team');
    const [showSkeleton, setShowSkeleton] = useState(false);
    const [priority, setPriority] = useState('medium');
    const [taskDone1, setTaskDone1] = useState(true);
    const [taskDone2, setTaskDone2] = useState(false);
    const [taskDone3, setTaskDone3] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState(true);

    const treeData = [
        {
            id: 'src', label: 'src', children: [
                {
                    id: 'components', label: 'components', children: [
                        { id: 'app-tsx', label: 'App.tsx' },
                        { id: 'header-tsx', label: 'Header.tsx' },
                        { id: 'sidebar-tsx', label: 'Sidebar.tsx' },
                    ]
                },
                { id: 'utils', label: 'utils', children: [{ id: 'helpers', label: 'helpers.ts' }] },
                { id: 'index', label: 'index.tsx' },
            ]
        },
        { id: 'package', label: 'package.json' },
        { id: 'readme', label: 'README.md' },
    ];

    return (
        <div className="w-full" style={{ fontFamily: config.fontFamily, color: config.colors.text }}>

            {/* App Navbar */}
            <NeoNavbar
                config={config}
                logo={<span className="font-black text-xl tracking-tighter uppercase">ProjectHub</span>}
                menuItems={[{ label: 'Dashboard', href: '#' }, { label: 'Tasks', href: '#' }, { label: 'Files', href: '#' }, { label: 'Team', href: '#' }]}
            />

            <div className="flex min-h-[600px]">
                {/* Left sidebar with tree + list */}
                <div className="w-64 border-r flex-shrink-0 flex flex-col" style={{ borderColor: config.colors.text + '10', backgroundColor: config.colors.surface }}>
                    <div className="p-4">
                        <NeoSearch config={config} placeholder="Search files..." />
                    </div>
                    <NeoDivider config={config} />
                    <div className="p-2 flex-1 overflow-y-auto">
                        <NeoTree config={config} data={treeData} selectedId={selectedFile} onSelect={(item) => setSelectedFile(item.id)} />
                    </div>
                    <NeoDivider config={config} />
                    <div className="p-3">
                        <NeoList
                            config={config}
                            density="compact"
                            items={[
                                { id: 1, title: 'Active Tasks', icon: <FileText size={14} />, meta: <NeoBadge config={config} variant="info" status="solid">3</NeoBadge> },
                                { id: 2, title: 'Completed', icon: <Check size={14} />, meta: <NeoBadge config={config} variant="success" status="solid">12</NeoBadge> },
                                { id: 3, title: 'Archived', icon: <Inbox size={14} />, meta: <span className="text-xs opacity-40">8</span> },
                            ]}
                            variant="action"
                        />
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 space-y-6 overflow-y-auto">

                    {/* Alert */}
                    <InspectableItem component="NeoAlert" componentProps={{ variant: 'info', title: 'Sprint 14 ends Friday' }} childrenText="3 tasks remaining — stay on track to hit the deadline." config={config} label="Info Alert">
                        <NeoAlert config={config} variant="info" title="Sprint 14 ends Friday">
                            3 tasks remaining — stay on track to hit the deadline.
                        </NeoAlert>
                    </InspectableItem>

                    {/* Task Board Header */}
                    <div className="flex items-center justify-between">
                        <NeoTypography config={config} variant="h3" className="text-xl font-bold">Task Board</NeoTypography>
                        <div className="flex items-center gap-3">
                            <NeoSelect
                                config={config}
                                options={[{ value: 'all', label: 'All Tasks' }, { value: 'mine', label: 'My Tasks' }, { value: 'unassigned', label: 'Unassigned' }]}
                                value="all"
                                variant="outlined"
                            />
                            <InspectableItem component="NeoButton" componentProps={{ variant: 'primary', size: 's' }} childrenText="New Task" config={config} label="Primary Button">
                                <NeoButton config={config} variant="primary" size="s" onClick={() => setModalOpen(true)}>
                                    <Plus size={14} className="mr-1" /> New Task
                                </NeoButton>
                            </InspectableItem>
                        </div>
                    </div>

                    {/* Task Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <NeoCard config={config} variant="surface" className="p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <InspectableItem component="NeoCheckbox" componentProps={{ checked: true, label: 'Design system audit' }} config={config} label="Checkbox — Checked">
                                    <NeoCheckbox config={config} checked={taskDone1} onChange={() => setTaskDone1(!taskDone1)} label="Design system audit" />
                                </InspectableItem>
                                <InspectableItem component="NeoBadge" componentProps={{ variant: 'success', status: 'outline' }} childrenText="Done" config={config} label="Success Badge">
                                    <NeoBadge config={config} variant="success" status="outline">Done</NeoBadge>
                                </InspectableItem>
                            </div>
                            <div className="flex items-center gap-2 pl-6">
                                <NeoAvatar config={config} initials="SC" size="xs" />
                                <span className="text-xs opacity-50">Sarah C. • 2 days ago</span>
                            </div>
                        </NeoCard>

                        <NeoCard config={config} variant="surface" className="p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <InspectableItem component="NeoCheckbox" componentProps={{ checked: false, label: 'API integration tests' }} config={config} label="Checkbox — Unchecked">
                                    <NeoCheckbox config={config} checked={taskDone2} onChange={() => setTaskDone2(!taskDone2)} label="API integration tests" />
                                </InspectableItem>
                                <InspectableItem component="NeoBadge" componentProps={{ variant: 'warning', status: 'outline' }} childrenText="In Progress" config={config} label="Warning Badge">
                                    <NeoBadge config={config} variant="warning" status="outline">In Progress</NeoBadge>
                                </InspectableItem>
                            </div>
                            <div className="flex items-center gap-2 pl-6">
                                <NeoAvatar config={config} initials="JW" size="xs" />
                                <span className="text-xs opacity-50">James W. • 5 hrs ago</span>
                            </div>
                        </NeoCard>

                        <NeoCard config={config} variant="surface" className="p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <NeoCheckbox config={config} checked={taskDone3} onChange={() => setTaskDone3(!taskDone3)} label="Deploy to staging" />
                                <NeoBadge config={config} variant="neutral" status="outline">Todo</NeoBadge>
                            </div>
                            <div className="flex items-center gap-2 pl-6">
                                <NeoAvatar config={config} initials="ED" size="xs" />
                                <span className="text-xs opacity-50">Emily D. • Unstarted</span>
                            </div>
                        </NeoCard>

                        {/* Empty state card */}
                        <NeoEmptyState
                            config={config}
                            title="No blocked tasks"
                            description="Great job! Everything is moving smoothly."
                            icon={<Check size={32} />}
                        />
                    </div>

                    <NeoDivider config={config} />

                    {/* Settings Section */}
                    <NeoTypography config={config} variant="h3" className="text-xl font-bold">Project Settings</NeoTypography>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left: Form controls */}
                        <NeoCard config={config} variant="surface" className="p-5 space-y-5">
                            <div className="space-y-3">
                                <label className="text-sm font-bold">Due Date</label>
                                <NeoDatePicker config={config} />
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-bold">Priority</label>
                                <div className="flex flex-col gap-2">
                                    {[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }].map(opt => (
                                        <NeoRadio
                                            key={opt.value}
                                            config={config}
                                            name="priority"
                                            label={opt.label}
                                            value={opt.value}
                                            checked={priority === opt.value}
                                            onChange={() => setPriority(opt.value)}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-bold">Visibility</label>
                                <NeoSelect
                                    config={config}
                                    options={[{ value: 'public', label: 'Public' }, { value: 'team', label: 'Team Only' }, { value: 'private', label: 'Private' }]}
                                    value={privacy}
                                    onChange={(v) => setPrivacy(v as string)}
                                    variant="filled"
                                />
                            </div>
                        </NeoCard>

                        {/* Right: Toggles + Upload */}
                        <NeoCard config={config} variant="surface" className="p-5 space-y-5">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Dark Mode</span>
                                    <InspectableItem component="NeoSwitch" componentProps={{ checked: true }} config={config} label="Toggle — On">
                                        <NeoSwitch config={config} checked={darkMode} onChange={setDarkMode} />
                                    </InspectableItem>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Notifications</span>
                                    <InspectableItem component="NeoSwitch" componentProps={{ checked: true }} config={config} label="Toggle — Notifications">
                                        <NeoSwitch config={config} checked={notifications} onChange={setNotifications} />
                                    </InspectableItem>
                                </div>
                            </div>

                            <NeoDivider config={config} />

                            <div className="space-y-2">
                                <label className="text-sm font-bold">Attachments</label>
                                <NeoFileUpload config={config} maxSize={10} />
                            </div>
                        </NeoCard>
                    </div>

                    {/* Skeleton preview */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <NeoTypography config={config} variant="h4" className="font-bold">Loading Preview</NeoTypography>
                            <NeoButton config={config} variant="surface" size="xs" onClick={() => setShowSkeleton(!showSkeleton)}>
                                {showSkeleton ? 'Hide' : 'Show'} Skeleton
                            </NeoButton>
                        </div>
                        {showSkeleton && (
                            <NeoCard config={config} variant="surface" className="p-5 space-y-3">
                                <div className="flex items-center gap-3">
                                    <NeoSkeleton config={config} variant="circular" width={40} height={40} />
                                    <div className="flex-1 space-y-2">
                                        <NeoSkeleton config={config} width="60%" height={12} />
                                        <NeoSkeleton config={config} width="40%" height={10} />
                                    </div>
                                </div>
                                <NeoSkeleton config={config} variant="rectangular" width="100%" height={80} />
                                <div className="flex gap-2">
                                    <NeoSkeleton config={config} width={80} height={32} variant="rectangular" />
                                    <NeoSkeleton config={config} width={80} height={32} variant="rectangular" />
                                </div>
                            </NeoCard>
                        )}
                    </div>
                </div>
            </div>

            {/* New Task Modal */}
            <NeoModal
                config={config}
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Create New Task"
                footer={
                    <>
                        <NeoButton config={config} variant="surface" onClick={() => setModalOpen(false)}>Cancel</NeoButton>
                        <NeoButton config={config} variant="primary" onClick={() => setModalOpen(false)}>Create Task</NeoButton>
                    </>
                }
            >
                <div className="space-y-4">
                    <NeoInput config={config} placeholder="Task name" />
                    <NeoInput config={config} placeholder="Description (optional)" />
                    <NeoSelect
                        config={config}
                        options={[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]}
                        value="medium"
                        placeholder="Priority"
                    />
                    <NeoDatePicker config={config} />
                </div>
            </NeoModal>
        </div>
    );
};
