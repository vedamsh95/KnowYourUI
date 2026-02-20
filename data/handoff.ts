
export interface ComponentTheory {
  summary: string;
  philosophy: string;
  physics: string;
  a11y: string;
}

export interface ComponentCode {
  install: string;
  usage: string;
  component: string;
  muiComponent?: string;
  props: { name: string; type: string; default: string; description: string }[];
}

export interface HandoffData {
  id: string;
  title: string;
  theory: ComponentTheory;
  code: ComponentCode;
}

export const NAV_HANDOFF: HandoffData = {
  id: 'neo-nav',
  title: 'Navigation Bar',
  theory: {
    summary: 'A responsive, top-level navigation container that anchors the user experience.',
    philosophy: 'The Navbar is the "North Star" of the application. In Neo-Brutalism, it is often heavy, bordered, and sticky, acting as a solid structural beam rather than a floating ephemeral element. It delineates the app functionality from the browser chrome.',
    physics: 'Sticky positioning (z-index: 50) ensures it remains the top layer. Heavy bottom borders (2px-4px) simulate a physical shelf.',
    a11y: 'Uses semantic <nav> tag. Interactive elements must have at least 44px touch targets. Contrast ratios should meet WCAG AA standards, especially for text on colored backgrounds.'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<NeoNav />`,
    component: `// components/NeoNav.tsx
export const NeoNav = () => (
  <nav className="border-b-4 border-black bg-white p-4 flex justify-between items-center sticky top-0 z-50">
    <div className="font-black text-xl tracking-tighter uppercase">NEO-LAB</div>
    <div className="flex gap-4 font-bold text-sm hidden sm:flex">
      <button className="hover:underline decoration-4 decoration-[#FD4D94]">Home</button>
      <button className="opacity-50 hover:opacity-100">About</button>
    </div>
    <button className="bg-black text-white px-4 py-2 font-bold uppercase text-xs hover:bg-[#FD4D94] transition-colors rounded-none">
        Sign In
    </button>
  </nav>
)`,
    muiComponent: `// components/MuiNav.tsx
import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material';

export const NeoNav = () => (
  <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid #000', bgcolor: 'background.paper', color: 'text.primary' }}>
    <Toolbar>
      <Typography variant="h6" sx={{ fontWeight: 900, flexGrow: 1, letterSpacing: '-0.05em' }}>
        NEO-LAB
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button color="inherit" sx={{ fontWeight: 700 }}>Home</Button>
        <Button variant="contained" disableElevation sx={{ borderRadius: 0, fontWeight: 'bold', bgcolor: 'black' }}>
            Sign In
        </Button>
      </Box>
    </Toolbar>
  </AppBar>
)`,
    props: [
      { name: 'activeTier', type: "'basic' | 'intermediate' | 'pro'", default: "'basic'", description: 'Controls the visible feature set.' },
      { name: 'onTierChange', type: '(tier: Tier) => void', default: '-', description: 'Callback when user switches tiers.' }
    ]
  }
};

export const STICKER_HANDOFF: HandoffData = {
  id: 'sticker-badge',
  title: 'Sticker Badge',
  theory: {
    summary: 'A playful, high-visibility label used to draw attention to new or critical items.',
    philosophy: 'Stickers break the grid. They are "slapped on" top of other elements, often with rotation and high-contrast colors, mimicking physical street art or price tags. They introduce organized chaos to a rigid layout.',
    physics: 'Rotation (-2deg to 2deg) mimics imperfect manual placement. Drop shadows are sharp and directional, suggesting a paper cutout lifted slightly off the surface.',
    a11y: 'Ensure text contrast is sufficient. If the sticker conveys status (e.g., "New"), ensure screen readers announce it via aria-label or visible text.'
  },
  code: {
    install: 'npm install clsx',
    usage: `<Sticker text="NEW ARRIVAL" color="bg-[#FD4D94]" />`,
    component: `// components/Sticker.tsx
export const Sticker = ({ text, color = 'bg-[#44FFFF]', rotate = '-rotate-2' }) => (
  <div 
    className={\`inline-block px-4 py-1 font-bold border-2 border-black shadow-[3px_3px_0px_black] transform \${rotate} \${color}\`}
  >
    {text}
  </div>
);`,
    props: [
      { name: 'text', type: 'string', default: '-', description: 'The content of the sticker.' },
      { name: 'color', type: 'string', default: "'bg-[#44FFFF]'", description: 'Tailwind background color class.' },
      { name: 'rotate', type: 'string', default: "'-rotate-2'", description: 'Tailwind rotation class (e.g. rotate-3).' }
    ]
  }
};

export const BUTTON_HANDOFF: HandoffData = {
  id: 'neo-button',
  title: 'Primary Button',
  theory: {
    summary: 'The primary call-to-action component, designed for high clickability and feedback.',
    philosophy: 'Neo-Brutal buttons are tactile. They aren\'t just "flat" shapes; they are physical switches. They have thick borders and hard shadows that "press down" (translate) when clicked, giving deeply satisfying mechanical feedback.',
    physics: 'Default state: Box-shadow offset (4px 4px). Active state: Transform translate(2px 2px) + Shadow removal. This simulates the button being physically depressed into the screen.',
    a11y: 'Focus states are critical - use a thick outline-offset. Ensure the button has a role="button" and responds to Enter/Space keys.'
  },
  code: {
    install: '',
    usage: `<NeoButton variant="primary">Get Started</NeoButton>`,
    component: `// components/NeoButton.tsx
export const NeoButton = ({ children, variant = 'primary', onClick }) => {
  const styles = {
    primary: "bg-[#FD4D94] text-white shadow-[4px_4px_0px_#1D1D1D] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#1D1D1D]",
    secondary: "bg-white text-black border-2 border-black shadow-[4px_4px_0px_#1D1D1D] hover:bg-gray-50"
  };

  return (
    <button 
        onClick={onClick}
        className={\`px-8 py-3 font-bold uppercase text-sm border-2 border-black transition-all active:translate-y-[2px] active:shadow-none \${styles[variant]}\`}
    >
      {children}
    </button>
  );
};`,
    muiComponent: `// components/MuiButton.tsx
import { Button } from '@mui/material';

export const NeoButton = ({ children }) => (
  <Button 
    variant="contained" 
    disableElevation
    sx={{
      bgcolor: '#FD4D94',
      color: '#fff',
      fontWeight: 'bold',
      borderRadius: 0,
      border: '2px solid black',
      boxShadow: '4px 4px 0px black',
      py: 1.5,
      px: 4,
      '&:hover': { bgcolor: '#ff7eb3', boxShadow: '6px 6px 0px black', transform: 'translate(-2px, -2px)' },
      '&:active': { boxShadow: 'none', transform: 'translate(4px, 4px)' }
    }}
  >
    {children}
  </Button>
);`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'surface'", default: "'primary'", description: 'Visual style of the button.' },
      { name: 'onClick', type: '() => void', default: '-', description: 'Click handler.' }
    ]
  }
};

export const INPUT_HANDOFF: HandoffData = {
  id: 'neo-input',
  title: 'Input Field',
  theory: {
    summary: 'A robust text input field for capturing user data, featuring clear validation and focus states.',
    philosophy: 'Inputs must be confident. A thick border indicates "click here". Validation states (Error/Success) should be loud and unambiguous. The focus ring is not just an accessibility requirement; it is a design feature.',
    physics: 'Focus: Border color change + Box-shadow bloom. Error: Shake animation (optional) + Red border.',
    a11y: 'Always associate labels with inputs using `htmlFor`. Ensure placeholder text has sufficient contrast, but rely on labels for core instructions.'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<NeoInput label="Username" placeholder="Enter name" />`,
    component: `// components/NeoInput.tsx
export const NeoInput = ({ label, error, ...props }) => (
  <div className="flex flex-col gap-1">
    {label && <label className="font-bold text-xs uppercase">{label}</label>}
    <input 
      className={\`border-2 p-3 font-medium outline-none transition-all
        \${error ? 'border-red-500 bg-red-50' : 'border-black focus:border-[#FD4D94] focus:shadow-[4px_4px_0px_#FD4D94]'}
      \`}
      {...props} 
    />
    {error && <span className="text-red-500 text-xs font-bold">Invalid input</span>}
  </div>
);`,
    props: [
      { name: 'label', type: 'string', default: '-', description: 'Label text displayed above the input.' },
      { name: 'error', type: 'boolean', default: 'false', description: 'Toggles error styling.' },
      { name: 'iconLeft', type: 'ReactNode', default: '-', description: 'Start adornment.' },
      { name: 'iconRight', type: 'ReactNode', default: '-', description: 'End adornment.' }
    ]
  }
};

export const CHECKBOX_HANDOFF: HandoffData = {
  id: 'neo-checkbox',
  title: 'Checkbox Control',
  theory: {
    summary: 'A binary selection control for options that can be toggled independently.',
    philosophy: 'Checkboxes are satisfying to tick. They should feel like marking a physical ballot. The checkmark should be bold and decisive.',
    physics: 'Click: Scale down slightly (0.95) then spring back. Checked state: Background fill + Checkmark animate in.',
    a11y: 'Use a native hidden checkbox for keyboard support and form submission, styling the visual proxy element. Support spacebar toggling.'
  },
  code: {
    install: 'npm install framer-motion',
    usage: `<NeoCheckbox label="Accept Terms" checked={isChecked} onChange={setIsChecked} />`,
    component: `// components/NeoCheckbox.tsx
// (Simplified)
export const NeoCheckbox = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className={\`w-6 h-6 border-2 border-black flex items-center justify-center transition-colors \${checked ? 'bg-[#FD4D94]' : 'bg-white'}\`}>
      {checked && <Check className="text-white w-4 h-4" />}
    </div>
    <span className="font-bold group-hover:underline">{label}</span>
    <input type="checkbox" className="hidden" checked={checked} onChange={(e) => onChange(e.target.checked)} />
  </label>
);`,
    props: [
      { name: 'checked', type: 'boolean', default: 'false', description: 'Controlled checked state.' },
      { name: 'onChange', type: '(checked: boolean) => void', default: '-', description: 'State update callback.' },
      { name: 'label', type: 'string', default: '-', description: 'Label text.' }
    ]
  }
};


export const INTERACTIVE_CARD_HANDOFF: HandoffData = {
  id: 'neo-card',
  title: 'Interactive Card',
  theory: {
    summary: 'A container for grouping related content and actions.',
    philosophy: 'Cards are the atoms of the layout. In this system, they are stark, outlined boxes. They don\'t try to blend in; they frame content aggressively. Interactive cards lift up on hover to invite interaction.',
    physics: 'Hover effect: Translate Y (-4px) + Increase Shadow. This mimics the card "floating up" closer to the user.',
    a11y: 'If the whole card is clickable, ensure there is no nested interactive content (like buttons inside buttons). Use aria-labelledby to associate the title with the card.'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<NeoCard title="Interactive" description="Click to explore." icon={MousePointer2} />`,
    component: `// components/NeoCard.tsx
export const NeoCard = ({ title, description, icon: Icon }) => (
  <div className="border-2 border-black bg-white p-8 shadow-[8px_8px_0px_#1D1D1D] hover:shadow-[12px_12px_0px_#FD4D94] transition-shadow cursor-pointer group">
    <div className="w-16 h-16 rounded-full bg-[#44FFFF] border-2 border-black flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {Icon && <Icon className="w-8 h-8 text-black" />}
    </div>
    <h3 className="text-2xl font-black uppercase mb-2">{title}</h3>
    <p className="opacity-60 font-medium">{description}</p>
  </div>
);`,
    props: [
      { name: 'title', type: 'string', default: '-', description: 'Card heading.' },
      { name: 'description', type: 'string', default: '-', description: 'Detail text.' },
      { name: 'icon', type: 'LucideIcon', default: '-', description: 'Optional icon component.' }
    ]
  }
};

export const FEATURE_CARD_HANDOFF: HandoffData = {
  id: 'feature-card',
  title: 'Feature Card',
  theory: {
    summary: 'A dense, compact card variant for listing features or grid items.',
    philosophy: 'Utilitarian and repetitive. Feature cards work best in grids. Their stark borders create a strong rhythm. Alternating background colors (white vs dark) create a checkerboard pattern that keeps the eye moving.',
    physics: 'Standard "Box Model" physics. Hard borders, hard shadows. Minimal movement on interaction to maintain grid stability.',
    a11y: 'Ensure sufficient contrast on dark variants. Icons should be decorative (aria-hidden) if adjacent text duplicates their meaning.'
  },
  code: {
    install: '',
    usage: `<FeatureCard title="Fast" subtitle="Zero Latency" variant="black" />`,
    component: `// components/FeatureCard.tsx
export const FeatureCard = ({ title, subtitle, variant = 'white' }) => (
  <div className={\`p-6 border-2 border-black \${variant === 'black' ? 'bg-[#1D1D1D] text-white' : 'bg-white text-black'} shadow-[6px_6px_0px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-transform\`}>
    <h3 className="text-xl font-black uppercase mb-1">{title}</h3>
    <p className="opacity-70 text-sm font-bold">{subtitle}</p>
  </div>
);`,
    props: [
      { name: 'title', type: 'string', default: '-', description: 'Feature name.' },
      { name: 'subtitle', type: 'string', default: '-', description: 'Short description.' },
      { name: 'variant', type: "'white' | 'black'", default: "'white'", description: 'Color theme of the card.' }
    ]
  }
};

export const SELECT_HANDOFF: HandoffData = {
  id: 'neo-select',
  title: 'Advanced Select',
  theory: {
    summary: 'A robust dropdown component supporting single and multi-select with search capabilities.',
    philosophy: 'Dropdowns should feel mechanical. Opening one is like pulling a lever. The menu should snap open with authority, not fade in timidly.',
    physics: 'Menu snaps to position. Selected items in multi-select mode are solid chips that feel tangible.',
    a11y: 'Full keyboard navigation (Arrow keys, Enter to select, Esc to close). Screen readers should announce the selected value and list options.'
  },
  code: {
    install: 'npm install framer-motion lucide-react',
    usage: `<NeoSelect options={options} value={val} onChange={setVal} />`,
    component: `// components/NeoSelect.tsx
export const NeoSelect = ({ options, value, onChange }) => (
  <div className="relative">
    <button className="border-2 border-black p-3 w-full text-left font-bold flex justify-between items-center shadow-[4px_4px_0px_black] active:translate-y-1 active:shadow-none transition-all">
      <span>{value ? options.find(o => o.value === value)?.label : 'Select...'}</span>
      <ChevronDown className="w-5 h-5" />
    </button>
    {/* Dropdown Menu would go here */}
  </div>
);`,
    props: [
      { name: 'options', type: '{ label: string; value: string }[]', default: '[]', description: 'Array of options.' },
      { name: 'value', type: 'string | string[]', default: '-', description: 'Selected value(s).' },
      { name: 'onChange', type: '(val: any) => void', default: '-', description: 'Change handler.' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Enable multi-select.' }
    ]
  }
};

export const STATS_HANDOFF: HandoffData = {
  id: 'neo-stats',
  title: 'Stats Card',
  theory: {
    summary: 'A high-impact data display component for dashboards.',
    philosophy: 'Data should be loud. Key metrics aren\'t just numbers; they are headlines. Stats cards frame these headlines with bold borders and aggressive typography.',
    physics: 'Static but imposing. Hover effects are minimal to keep focus on the data.',
    a11y: 'Ensure screen readers announce the label and value clearly. Trends (up/down) should have text alternatives (e.g., "up 12%").'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<NeoStatsCard title="Revenue" value="$50k" trend={12} icon={<DollarSign />} />`,
    component: `// components/NeoStatsCard.tsx
export const NeoStatsCard = ({ title, value, trend, icon }) => (
  <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_rgba(0,0,0,0.1)]">
    <div className="flex justify-between items-start mb-4">
      <div className="opacity-50 font-bold uppercase text-xs tracking-wider">{title}</div>
      <div className="p-2 bg-gray-100 rounded-full border border-black">{icon}</div>
    </div>
    <div className="text-4xl font-black mb-2">{value}</div>
    <div className={\`text-xs font-bold \${trend > 0 ? 'text-green-600' : 'text-red-600'}\`}>
      {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}% from last month
    </div>
  </div>
);`,
    props: [
      { name: 'title', type: 'string', default: '-', description: 'Metric label.' },
      { name: 'value', type: 'string | number', default: '-', description: 'Main data value.' },
      { name: 'trend', type: 'number', default: '0', description: 'Percentage change.' },
      { name: 'icon', type: 'ReactNode', default: '-', description: 'Icon element.' }
    ]
  }
};

export const SEARCH_HANDOFF: HandoffData = {
  id: 'neo-search',
  title: 'Search Input',
  theory: {
    summary: 'A specialized input for search queries with an icon and optional debounce.',
    philosophy: 'Investigation requires a tool. The search bar is that tool. It should feel precise and ready.',
    physics: 'Focus expands the border color. Typing indicator (optional spinner) adds life.',
    a11y: 'Role="search". Label should be visible or aria-label provided.'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<NeoSearch onSearch={handleSearch} />`,
    component: `// components/NeoSearch.tsx
export const NeoSearch = ({ onSearch }) => (
  <div className="relative">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
    <input 
      className="w-full pl-10 pr-4 py-3 border-2 border-black font-bold outline-none focus:shadow-[4px_4px_0px_#FD4D94] transition-all"
      placeholder="Search..." 
      onChange={(e) => onSearch(e.target.value)}
    />
  </div>
);`,
    props: [
      { name: 'onSearch', type: '(query: string) => void', default: '-', description: 'Callback triggered on input.' }
    ]
  }
};

export const SPINNER_HANDOFF: HandoffData = {
  id: 'neo-spinner',
  title: 'Loading Spinner',
  theory: {
    summary: 'An animated indicator for indeterminate loading states.',
    philosophy: 'Even waiting should look intentional. A brutalist spinner isn\'t a fading wisp; it\'s a churning gear or a strobe.',
    physics: 'Continuous rotation. Linear timing functions feel more mechanical than ease-in-out.',
    a11y: 'Role="status". Aria-label="Loading". Reduce motion preference should fall back to a static "Loading..." text.'
  },
  code: {
    install: 'npm install lucide-react',
    usage: `<Loader2 className="animate-spin" />`,
    component: `// Using Lucide React directly
import { Loader2 } from 'lucide-react';

export const Spinner = () => <Loader2 className="animate-spin text-black" />;`,
    props: [
      { name: 'className', type: 'string', default: '-', description: 'Tailwind classes for color/size.' }
    ]
  }
};

export const DATEPICKER_HANDOFF: HandoffData = {
  id: 'neo-datepicker',
  title: 'Date Picker',
  theory: {
    summary: 'A calendar interface for date selection.',
    philosophy: 'Time is a grid. The calendar should look like a printed schedule—bordered, rigid, and clear.',
    physics: 'Days are buttons. Hovering them should feel tactile.',
    a11y: 'Complex keyboard navigation required. Ensure focus management within the grid.'
  },
  code: {
    install: 'date-fns react-day-picker',
    usage: `<NeoDatePicker value={date} onChange={setDate} />`,
    component: `// components/NeoDatePicker.tsx
export const NeoDatePicker = ({ value, onChange }) => (
  <div className="border-2 border-black p-4 bg-white inline-block shadow-[8px_8px_0px_black]">
    {/* Calendar logic here */}
    <div className="text-center font-bold mb-4">October 2025</div>
    <div className="grid grid-cols-7 gap-1">
      {/* Days */}
    </div>
  </div>
);`,
    props: [
      { name: 'value', type: 'Date', default: '-', description: 'Selected date.' },
      { name: 'onChange', type: '(date: Date) => void', default: '-', description: 'Date update handler.' }
    ]
  }
};

export const SLIDER_HANDOFF: HandoffData = {
  id: 'neo-slider',
  title: 'Range Slider',
  theory: {
    summary: 'A control for selecting a numeric value from a range.',
    philosophy: 'A physical fader. The thumb should be blocky and easy to grab. The track is a rail.',
    physics: 'Thumb follows pointer 1:1. Snapping to steps provides haptic-like feedback visually.',
    a11y: 'Role="slider". Aria-valuenow, aria-valuemin, aria-valuemax support required. Arrow key support.'
  },
  code: {
    install: '-',
    usage: `<NeoSlider value={vol} onChange={setVol} />`,
    component: `// components/NeoSlider.tsx
export const NeoSlider = ({ value, onChange }) => (
  <input 
    type="range" 
    className="w-full h-2 bg-black rounded-lg appearance-none cursor-pointer accent-[#FD4D94]" 
    value={value} 
    onChange={(e) => onChange(Number(e.target.value))} 
  />
);`,
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current value.' },
      { name: 'onChange', type: '(val: number) => void', default: '-', description: 'Value change handler.' }
    ]
  }
};

export const FILEUPLOAD_HANDOFF: HandoffData = {
  id: 'neo-upload',
  title: 'File Upload',
  theory: {
    summary: 'A drag-and-drop zone for file selection.',
    philosophy: 'A drop zone is a target. It needs to look like a landing pad. Dashed borders are the universal signifier, but make them thick and loud.',
    physics: 'Drag over: Background highlight + Scale up slightly. Drop: Snap back.',
    a11y: 'Must also work via standard file dialog (click to upload). Keyboard focusable.'
  },
  code: {
    install: 'react-dropzone',
    usage: `<NeoFileUpload multiple />`,
    component: `// components/NeoFileUpload.tsx
export const NeoFileUpload = () => (
  <div className="border-4 border-dashed border-gray-300 p-12 text-center hover:border-black hover:bg-gray-50 transition-colors cursor-pointer">
    <Upload className="mx-auto mb-4 opacity-50" />
    <p className="font-bold">Drag & Drop files here</p>
  </div>
);`,
    props: [
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow multiple files.' }
    ]
  }
};


export const PROGRESS_HANDOFF: HandoffData = {
  id: 'neo-progress',
  title: 'Progress Bar',
  theory: {
    summary: 'A visual indicator of an operation\'s completion status.',
    philosophy: 'Progress should be tangible. A Neo-Brutalist progress bar fills up like a tank. It doesn\'t just slide; it accumulates.',
    physics: 'The bar fills with a solid color. Striped animations (barber pole) add a sense of active work.',
    a11y: 'Role="progressbar". Aria-valuenow, aria-valuemin, aria-valuemax are essential. Use aria-busy="true" if indeterminate.'
  },
  code: {
    install: 'npm install framer-motion',
    usage: `<NeoProgress value={45} size="m" variant="striped" />`,
    component: `// components/NeoProgress.tsx
export const NeoProgress = ({ value, max = 100, variant = 'default' }) => (
  <div className="w-full h-4 border-2 border-black p-[2px] bg-white">
    <div 
      style={{ width: \`\${(value / max) * 100}%\` }}
      className={\`h-full bg-[#FD4D94] transition-all duration-300 \${variant === 'striped' ? 'bg-striped-pattern' : ''}\`}
    />
  </div>
);`,
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current progress.' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value.' },
      { name: 'variant', type: "'default' | 'striped' | 'circular'", default: "'default'", description: 'Visual style.' }
    ]
  }
};

export const TABLE_HANDOFF: HandoffData = {
  id: 'neo-table',
  title: 'Data Table',
  theory: {
    summary: 'A dense, organized grid for displaying large datasets.',
    philosophy: 'Data tables are information engines. In this system, they are stark spreadsheets. Borders define cells clearly. Headers are uppercase and commanding.',
    physics: 'Hover rows highlight the entire strip (`bg-black/5`). Sorting headers implies a mechanical reordering.',
    a11y: 'Use semantic <table>, <thead>, <tbody>. Headers need scope="col" or scope="row". Ensure sortable headers are buttons.'
  },
  code: {
    install: '-',
    usage: `<NeoTable columns={cols} data={users} />`,
    component: `// components/NeoTable.tsx
export const NeoTable = ({ columns, data }) => (
  <div className="border border-black/10 rounded-xl overflow-hidden">
    <table className="w-full text-left text-sm">
      <thead className="bg-black/5 font-bold uppercase">
        <tr>{columns.map(c => <th key={c.key} className="p-4">{c.label}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-black/5">
        {data.map(row => (
          <tr key={row.id} className="hover:bg-black/5 transition-colors">
            {columns.map(c => <td key={c.key} className="p-4">{row[c.key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);`,
    props: [
      { name: 'columns', type: 'Column[]', default: '[]', description: 'Column definitions.' },
      { name: 'data', type: 'T[]', default: '[]', description: 'Data array.' },
      { name: 'striped', type: 'boolean', default: 'false', description: 'Alternating row colors.' }
    ]
  }
};

export const TREE_HANDOFF: HandoffData = {
  id: 'neo-tree',
  title: 'Tree View',
  theory: {
    summary: 'A hierarchical list for displaying nested data structures.',
    philosophy: 'Trees represent directory structures or nested categories. Indentation is the primary visual cue. Connectors (lines) can be used for extra clarity.',
    physics: 'Expand/Collapse animations should change height abruptly or slide specifically. Selected items are highlighted with a full-width block.',
    a11y: 'Role="tree". Aria-expanded states on nodes. Keyboard navigation (Left/Right to collapse/expand, Up/Down to traverse).'
  },
  code: {
    install: 'lucide-react',
    usage: `<NeoTree data={fileSystem} onSelect={handleSelect} />`,
    component: `// components/NeoTree.tsx
export const NeoTree = ({ data }) => (
  <div className="border border-black/10 p-4 rounded-xl">
    {data.map(node => <TreeNode key={node.id} node={node} />)}
  </div>
);`,
    props: [
      { name: 'data', type: 'TreeItem[]', default: '[]', description: 'Nested data structure.' },
      { name: 'onSelect', type: '(item: TreeItem) => void', default: '-', description: 'Selection handler.' }
    ]
  }
};

export const CHART_HANDOFF: HandoffData = {
  id: 'neo-chart',
  title: 'Data Charts',
  theory: {
    summary: 'Visual representations of quantitative data.',
    philosophy: 'Charts should be readable at a glance. We prioritize high-contrast lines and solid fills over gradients. Tooltips should snap to data points.',
    physics: 'SVG paths animate via dash-offset on load. Hovering a segment expands it (Pie) or highlights the point (Line).',
    a11y: 'Provide a tabular alternative for screen readers. Use distinct patterns or shapes in addition to color for colorblind users.'
  },
  code: {
    install: '-',
    usage: `<NeoChart type="line" data={salesData} />`,
    component: `// components/NeoChart.tsx
export const NeoChart = ({ type, data }) => (
  <svg viewBox="0 0 100 50" className="w-full h-full">
    {/* Custom SVG rendering logic */}
    <path d={generatePath(data)} stroke="black" strokeWidth="2" fill="none" />
  </svg>
);`,
    props: [
      { name: 'data', type: 'ChartData[]', default: '[]', description: 'Data points (label/value).' },
      { name: 'type', type: "'line' | 'bar' | 'area' | 'pie'", default: "'line'", description: 'Chart type.' },
      { name: 'height', type: 'number', default: '300', description: 'Container height.' }
    ]
  }
};
