/**
 * Snippet Generator — Generates generic, self-contained React + Tailwind code
 * that users can copy-paste directly into their own projects.
 * 
 * NO library imports, NO API references — just plain React + Tailwind.
 */

export interface SnippetProps {
    [key: string]: any;
}

// ============================================================
// COMPONENT CODE TEMPLATES — Pure React + Tailwind, standalone
// ============================================================

const COMPONENT_TEMPLATES: Record<string, (props: SnippetProps, children?: string) => { usage: string; source: string; description: string }> = {
    NeoButton: (props, children) => {
        const variant = props.variant || 'primary';
        const size = props.size || 'md';
        const loading = props.loading || false;
        const disabled = props.disabled || false;

        const variantStyles: Record<string, string> = {
            primary: 'bg-pink-500 text-white hover:bg-pink-600 border-2 border-black shadow-[4px_4px_0px_#000] active:translate-y-[2px] active:shadow-none',
            secondary: 'bg-white text-black border-2 border-black shadow-[4px_4px_0px_#000] hover:bg-gray-50',
            surface: 'bg-transparent text-current hover:bg-black/5',
            destructive: 'bg-red-500 text-white hover:bg-red-600 border-2 border-black shadow-[4px_4px_0px_#000]',
            link: 'bg-transparent text-pink-500 hover:underline decoration-2',
            ghost: 'bg-transparent text-current hover:bg-white/10',
            outline: 'bg-transparent border-2 border-current hover:bg-black/5',
        };

        const sizeStyles: Record<string, string> = {
            xs: 'px-2 py-1 text-xs',
            s: 'px-3 py-1.5 text-sm',
            sm: 'px-3 py-1.5 text-sm',
            m: 'px-4 py-2 text-sm',
            md: 'px-4 py-2 text-sm',
            l: 'px-6 py-3 text-base',
            lg: 'px-6 py-3 text-base',
            xl: 'px-8 py-4 text-lg',
        };

        const style = variantStyles[variant] || variantStyles.primary;
        const sz = sizeStyles[size] || sizeStyles.md;

        return {
            description: `A ${variant} button${loading ? ' with loading state' : ''}${disabled ? ', disabled' : ''}`,
            usage: `<button
  className="${sz} font-bold uppercase tracking-wider transition-all ${style}${disabled ? ' opacity-50 cursor-not-allowed' : ''}${loading ? ' cursor-wait' : ''}"${disabled ? '\n  disabled' : ''}
>
  ${loading ? '<Loader2 className="animate-spin inline mr-2" size={16} />' : ''}${children || 'Button'}
</button>`,
            source: `import React from 'react';
${loading ? "import { Loader2 } from 'lucide-react';\n" : ''}
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'surface' | 'destructive' | 'link';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = '${variant}',
  size = '${size}',
  loading = ${loading},
  disabled = ${disabled},
  onClick,
}) => {
  const variants = {
    primary: 'bg-pink-500 text-white hover:bg-pink-600 border-2 border-black shadow-[4px_4px_0px_#000] active:translate-y-[2px] active:shadow-none',
    secondary: 'bg-white text-black border-2 border-black shadow-[4px_4px_0px_#000] hover:bg-gray-50',
    surface: 'bg-transparent text-current hover:bg-black/5',
    destructive: 'bg-red-500 text-white hover:bg-red-600 border-2 border-black shadow-[4px_4px_0px_#000]',
    link: 'bg-transparent text-pink-500 hover:underline decoration-2',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={\`\${sizes[size]} \${variants[variant]} font-bold uppercase tracking-wider transition-all \${disabled ? 'opacity-50 cursor-not-allowed' : ''}\`}
    >
      {loading && <Loader2 className="animate-spin inline mr-2" size={16} />}
      {children}
    </button>
  );
};`
        };
    },

    NeoCard: (props) => {
        const variant = props.variant || 'primary';
        const variantStyles: Record<string, string> = {
            primary: 'bg-white/10 border border-white/10 backdrop-blur-sm',
            secondary: 'bg-white/5 border border-white/10',
            surface: 'bg-black/5 border border-white/5',
            glass: 'bg-white/5 backdrop-blur-xl border border-white/20',
            outline: 'bg-transparent border-2 border-white/20',
        };
        const style = variantStyles[variant] || variantStyles.primary;

        return {
            description: `A ${variant} card container`,
            usage: `<div className="rounded-xl ${style} p-6">
  <h3 className="text-xl font-bold mb-2">Card Title</h3>
  <p className="opacity-70">Card content goes here.</p>
</div>`,
            source: `import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'surface' | 'glass' | 'outline';
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = '${variant}',
  className = '',
  onClick,
}) => {
  const variants = {
    primary: 'bg-white/10 border border-white/10 backdrop-blur-sm',
    secondary: 'bg-white/5 border border-white/10',
    surface: 'bg-black/5 border border-white/5',
    glass: 'bg-white/5 backdrop-blur-xl border border-white/20',
    outline: 'bg-transparent border-2 border-white/20',
  };

  return (
    <div
      onClick={onClick}
      className={\`rounded-xl \${variants[variant]} \${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''} \${className}\`}
    >
      {children}
    </div>
  );
};`
        };
    },

    NeoCheckbox: (props) => {
        const checked = props.checked ?? false;
        const disabled = props.disabled ?? false;
        const label = props.label || 'Option';

        return {
            description: `A checkbox${checked ? ' (checked)' : ''}${disabled ? ', disabled' : ''}`,
            usage: `<label className="flex items-center gap-3 cursor-pointer group">
  <div className="w-5 h-5 rounded border-2 ${checked ? 'bg-pink-500 border-pink-500' : 'border-gray-400'} flex items-center justify-center transition-colors">
    ${checked ? '<svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>' : ''}
  </div>
  <span className="text-sm font-medium${disabled ? ' opacity-50' : ''}">${label}</span>
</label>`,
            source: `import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label = '${label}',
  checked: controlledChecked,
  onChange,
  disabled = ${disabled},
}) => {
  const [internalChecked, setInternalChecked] = useState(${checked});
  const isChecked = controlledChecked ?? internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <label
      className={\`flex items-center gap-3 cursor-pointer group \${disabled ? 'opacity-50 cursor-not-allowed' : ''}\`}
      onClick={toggle}
    >
      <div className={\`w-5 h-5 rounded border-2 flex items-center justify-center transition-all \${
        isChecked ? 'bg-pink-500 border-pink-500' : 'border-gray-400 group-hover:border-pink-400'
      }\`}>
        {isChecked && <Check size={14} className="text-white" />}
      </div>
      {label && <span className="text-sm font-medium">{label}</span>}
    </label>
  );
};`
        };
    },

    NeoBadge: (props, children) => {
        const variant = props.variant || 'neutral';
        const status = props.status || 'solid';

        const colorMap: Record<string, Record<string, string>> = {
            neutral: { solid: 'bg-gray-500 text-white', outline: 'border border-gray-500 text-gray-400', soft: 'bg-gray-500/10 text-gray-400' },
            brand: { solid: 'bg-pink-500 text-white', outline: 'border border-pink-500 text-pink-400', soft: 'bg-pink-500/10 text-pink-400' },
            success: { solid: 'bg-green-500 text-white', outline: 'border border-green-500 text-green-400', soft: 'bg-green-500/10 text-green-400' },
            error: { solid: 'bg-red-500 text-white', outline: 'border border-red-500 text-red-400', soft: 'bg-red-500/10 text-red-400' },
        };

        const style = colorMap[variant]?.[status] || colorMap.neutral.solid;

        return {
            description: `A ${variant} ${status} badge`,
            usage: `<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${style}">
  ${children || variant}
</span>`,
            source: `import React from 'react';
import { X } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'brand' | 'success' | 'error';
  status?: 'solid' | 'outline' | 'soft';
  onDismiss?: () => void;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = '${variant}',
  status = '${status}',
  onDismiss,
}) => {
  const colors = {
    neutral: { solid: 'bg-gray-500 text-white', outline: 'border border-gray-500 text-gray-400', soft: 'bg-gray-500/10 text-gray-400' },
    brand: { solid: 'bg-pink-500 text-white', outline: 'border border-pink-500 text-pink-400', soft: 'bg-pink-500/10 text-pink-400' },
    success: { solid: 'bg-green-500 text-white', outline: 'border border-green-500 text-green-400', soft: 'bg-green-500/10 text-green-400' },
    error: { solid: 'bg-red-500 text-white', outline: 'border border-red-500 text-red-400', soft: 'bg-red-500/10 text-red-400' },
  };

  return (
    <span className={\`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold \${colors[variant][status]}\`}>
      {children}
      {onDismiss && (
        <button onClick={onDismiss} className="ml-1 hover:opacity-70">
          <X size={12} />
        </button>
      )}
    </span>
  );
};`
        };
    },

    NeoSwitch: (props) => {
        const checked = props.checked ?? false;
        const disabled = props.disabled ?? false;

        return {
            description: `A toggle switch${checked ? ' (on)' : ' (off)'}${disabled ? ', disabled' : ''}`,
            usage: `<button
  className="relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-pink-500' : 'bg-gray-600'}${disabled ? ' opacity-50 cursor-not-allowed' : ''}"
>
  <div className="absolute top-0.5 ${checked ? 'left-[22px]' : 'left-0.5'} w-5 h-5 rounded-full bg-white shadow transition-all" />
</button>`,
            source: `import React, { useState } from 'react';

interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
  checked: controlledChecked,
  onChange,
  disabled = ${disabled},
}) => {
  const [internalChecked, setInternalChecked] = useState(${checked});
  const isChecked = controlledChecked ?? internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <button
      onClick={toggle}
      disabled={disabled}
      className={\`relative w-11 h-6 rounded-full transition-colors \${isChecked ? 'bg-pink-500' : 'bg-gray-600'} \${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}\`}
    >
      <div
        className={\`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all \${isChecked ? 'left-[22px]' : 'left-0.5'}\`}
      />
    </button>
  );
};`
        };
    },

    NeoProgress: (props) => {
        const value = props.value ?? 50;
        const size = props.size || 'm';
        const variant = props.variant || 'linear';
        const showValue = props.showValue ?? false;

        const heightMap: Record<string, string> = { s: 'h-1', m: 'h-2', l: 'h-3' };
        const height = heightMap[size] || 'h-2';

        if (variant === 'circular') {
            return {
                description: `A circular progress indicator at ${value}%`,
                usage: `<div className="relative inline-flex items-center justify-center">
  <svg className="w-16 h-16 -rotate-90">
    <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="opacity-10" />
    <circle cx="32" cy="32" r="28" fill="none" stroke="rgb(236 72 153)" strokeWidth="4"
      strokeDasharray="${2 * Math.PI * 28}" strokeDashoffset="${2 * Math.PI * 28 * (1 - value / 100)}"
      strokeLinecap="round" className="transition-all duration-500" />
  </svg>
  ${showValue ? `<span className="absolute text-xs font-bold">${value}%</span>` : ''}
</div>`,
                source: `import React from 'react';

interface CircularProgressProps {
  value: number;
  size?: number;
  showValue?: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 64,
  showValue = ${showValue},
}) => {
  const radius = (size / 2) - 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="currentColor" strokeWidth="4" className="opacity-10" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgb(236 72 153)" strokeWidth="4"
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" className="transition-all duration-500" />
      </svg>
      {showValue && <span className="absolute text-xs font-bold">{value}%</span>}
    </div>
  );
};`
            };
        }

        return {
            description: `A linear progress bar at ${value}%`,
            usage: `<div className="w-full">
  ${showValue ? `<div className="flex justify-between mb-1"><span className="text-xs font-medium">Progress</span><span className="text-xs font-bold">${value}%</span></div>` : ''}
  <div className="w-full ${height} bg-white/10 rounded-full overflow-hidden">
    <div className="${height} bg-pink-500 rounded-full transition-all duration-500" style={{ width: '${value}%' }} />
  </div>
</div>`,
            source: `import React from 'react';

interface ProgressProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  size = 'md',
  showValue = ${showValue},
}) => {
  const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' };

  return (
    <div className="w-full">
      {showValue && (
        <div className="flex justify-between mb-1">
          <span className="text-xs font-medium">Progress</span>
          <span className="text-xs font-bold">{value}%</span>
        </div>
      )}
      <div className={\`w-full \${heights[size]} bg-white/10 rounded-full overflow-hidden\`}>
        <div
          className={\`\${heights[size]} bg-pink-500 rounded-full transition-all duration-500\`}
          style={{ width: \`\${value}%\` }}
        />
      </div>
    </div>
  );
};`
        };
    },

    NeoAlert: (props, children) => {
        const variant = props.variant || 'info';
        const title = props.title || 'Alert';

        const variantConfig: Record<string, { bg: string; border: string; icon: string }> = {
            info: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: 'ℹ️' },
            success: { bg: 'bg-green-500/10', border: 'border-green-500/20', icon: '✅' },
            warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', icon: '⚠️' },
            error: { bg: 'bg-red-500/10', border: 'border-red-500/20', icon: '❌' },
        };

        const v = variantConfig[variant] || variantConfig.info;

        return {
            description: `A ${variant} alert with title "${title}"`,
            usage: `<div className="p-4 rounded-lg ${v.bg} border ${v.border}">
  <div className="flex items-start gap-3">
    <span className="text-lg">${v.icon}</span>
    <div>
      <h4 className="font-bold text-sm">${title}</h4>
      <p className="text-sm opacity-80 mt-1">${children || 'Alert message here.'}</p>
    </div>
  </div>
</div>`,
            source: `import React from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';

interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  variant = '${variant}',
  title,
  children,
  onClose,
}) => {
  const config = {
    info:    { bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: Info, color: 'text-blue-400' },
    success: { bg: 'bg-green-500/10', border: 'border-green-500/20', icon: CheckCircle, color: 'text-green-400' },
    warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', icon: AlertTriangle, color: 'text-yellow-400' },
    error:   { bg: 'bg-red-500/10', border: 'border-red-500/20', icon: XCircle, color: 'text-red-400' },
  };

  const { bg, border, icon: Icon, color } = config[variant];

  return (
    <div className={\`p-4 rounded-lg \${bg} border \${border}\`}>
      <div className="flex items-start gap-3">
        <Icon size={20} className={color} />
        <div className="flex-1">
          <h4 className="font-bold text-sm">{title}</h4>
          <div className="text-sm opacity-80 mt-1">{children}</div>
        </div>
        {onClose && (
          <button onClick={onClose} className="opacity-50 hover:opacity-100">
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};`
        };
    },

    NeoInput: (props) => {
        const placeholder = props.placeholder || 'Enter text...';
        const disabled = props.disabled ?? false;
        const readOnly = props.readOnly ?? false;
        const status = props.status || 'default';
        const label = props.label || '';

        const statusBorders: Record<string, string> = {
            default: 'border-white/20 focus:border-pink-500',
            error: 'border-red-500',
            success: 'border-green-500',
        };
        const border = statusBorders[status] || statusBorders.default;

        return {
            description: `An input field${disabled ? ' (disabled)' : readOnly ? ' (read-only)' : ''} with ${status} state`,
            usage: `<div className="space-y-1.5">
  ${label ? `<label className="text-xs font-bold uppercase tracking-wider opacity-60">${label}</label>` : ''}
  <input
    type="text"
    placeholder="${placeholder}"
    className="w-full px-4 py-2.5 bg-white/5 border ${border} rounded-lg text-sm outline-none transition-colors"
    ${disabled ? 'disabled' : ''}${readOnly ? 'readOnly' : ''}
  />
  ${props.helperText ? `<p className="text-xs ${status === 'error' ? 'text-red-400' : 'opacity-50'}">${props.helperText}</p>` : ''}
</div>`,
            source: `import React from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  status?: 'default' | 'error' | 'success';
  helperText?: string;
  disabled?: boolean;
  readOnly?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder = '${placeholder}',
  value,
  onChange,
  status = '${status}',
  helperText,
  disabled = ${disabled},
  readOnly = ${readOnly},
  iconLeft,
  iconRight,
}) => {
  const borders = {
    default: 'border-white/20 focus:border-pink-500 focus:ring-1 focus:ring-pink-500/20',
    error: 'border-red-500 focus:ring-1 focus:ring-red-500/20',
    success: 'border-green-500 focus:ring-1 focus:ring-green-500/20',
  };

  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs font-bold uppercase tracking-wider opacity-60">{label}</label>}
      <div className="relative">
        {iconLeft && <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50">{iconLeft}</div>}
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          onChange={(e) => onChange?.(e.target.value)}
          className={\`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-sm outline-none transition-all \${borders[status]} \${iconLeft ? 'pl-10' : ''} \${iconRight ? 'pr-10' : ''} \${disabled ? 'opacity-50 cursor-not-allowed' : ''}\`}
        />
        {iconRight && <div className="absolute right-3 top-1/2 -translate-y-1/2">{iconRight}</div>}
      </div>
      {helperText && <p className={\`text-xs \${status === 'error' ? 'text-red-400' : 'opacity-50'}\`}>{helperText}</p>}
    </div>
  );
};`
        };
    },

    NeoStatsCard: (props) => {
        const title = props.title || 'Metric';
        const value = props.value || '0';
        const trend = props.trend;

        return {
            description: `A stats card showing "${title}" = ${value}`,
            usage: `<div className="p-6 rounded-xl bg-white/5 border border-white/10">
  <div className="flex justify-between items-start mb-4">
    <span className="text-xs font-bold uppercase tracking-wider opacity-50">${title}</span>
  </div>
  <div className="text-3xl font-black mb-1">${value}</div>
  ${trend !== undefined ? `<div className="text-xs font-bold ${trend > 0 ? 'text-green-400' : 'text-red-400'}">${trend > 0 ? '↑' : '↓'} ${Math.abs(trend)}%</div>` : ''}
</div>`,
            source: `import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: number;
  icon?: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  trend,
  icon,
}) => {
  return (
    <div className="p-6 rounded-xl bg-white/5 border border-white/10">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold uppercase tracking-wider opacity-50">{title}</span>
        {icon && <div className="p-2 bg-white/5 rounded-lg">{icon}</div>}
      </div>
      <div className="text-3xl font-black mb-1">{value}</div>
      {trend !== undefined && (
        <div className={\`flex items-center gap-1 text-xs font-bold \${trend > 0 ? 'text-green-400' : 'text-red-400'}\`}>
          {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {Math.abs(trend)}% from last month
        </div>
      )}
    </div>
  );
};`
        };
    },
};

// Fallback for components not yet templated
function generateFallbackSnippet(component: string, props: SnippetProps, children?: string): { usage: string; source: string; description: string } {
    const propsStr = Object.entries(props)
        .filter(([k]) => !['config', 'id', 'onClick', 'className', 'style'].includes(k))
        .map(([k, v]) => {
            if (typeof v === 'boolean') return v ? k : null;
            if (typeof v === 'string') return `${k}="${v}"`;
            if (typeof v === 'number') return `${k}={${v}}`;
            return `${k}={/* ... */}`;
        })
        .filter(Boolean)
        .join('\n    ');

    const cleanName = component.replace('Neo', '');

    return {
        description: `${cleanName} component`,
        usage: `{/* ${cleanName} — Use this as a starting point */}
<div className="p-4 rounded-lg border border-white/10 bg-white/5">
  ${children || `<span>${cleanName} content</span>`}
</div>`,
        source: `// ${cleanName} Component
// Customize the styles and logic to match your design system
import React from 'react';

interface ${cleanName}Props {
${Object.entries(props)
                .filter(([k]) => !['config', 'id', 'onClick', 'className', 'style'].includes(k))
                .map(([k, v]) => `  ${k}?: ${typeof v === 'boolean' ? 'boolean' : typeof v === 'number' ? 'number' : 'string'};`)
                .join('\n')}
  children?: React.ReactNode;
}

export const ${cleanName}: React.FC<${cleanName}Props> = (props) => {
  return (
    <div className="p-4 rounded-lg border border-white/10 bg-white/5">
      {props.children}
    </div>
  );
};`
    };
}

// ============================================================
// PUBLIC API
// ============================================================

export interface GeneratedSnippet {
    usage: string;
    source: string;
    description: string;
    componentName: string;
    propsUsed: string[];
}

export function generateSnippet(
    componentName: string,
    props: SnippetProps,
    children?: string
): GeneratedSnippet {
    const template = COMPONENT_TEMPLATES[componentName];
    const propsUsed = Object.keys(props).filter(k => !['config', 'id', 'onClick', 'className', 'style'].includes(k));

    const result = template
        ? template(props, children)
        : generateFallbackSnippet(componentName, props, children);

    return {
        ...result,
        componentName,
        propsUsed,
    };
}

export function generateLesson(
    componentName: string,
    props: SnippetProps,
    children?: string
): { title: string; steps: { label: string; code: string; explanation: string }[] } {
    const snippet = generateSnippet(componentName, props, children);
    const cleanName = componentName.replace('Neo', '');

    return {
        title: `Build a ${cleanName} Component`,
        steps: [
            {
                label: '1. The Quick Copy',
                code: snippet.usage,
                explanation: `This is the exact JSX for this variant. You can paste it directly into your component. It uses only Tailwind CSS classes — no external dependencies needed.`
            },
            {
                label: '2. Understanding the Styles',
                code: snippet.usage,
                explanation: snippet.propsUsed.length > 0
                    ? `This variant uses: ${snippet.propsUsed.map(p => `\`${p}="${props[p]}"\``).join(', ')}. Each prop maps to different Tailwind classes. You can mix and match these to create your own variants.`
                    : 'This is the default variant. All styling is done with Tailwind utility classes that you can customize.'
            },
            {
                label: '3. Build Your Own Reusable Component',
                code: snippet.source,
                explanation: `Here's a complete, self-contained React component with TypeScript types. Copy this into your project as \`${cleanName}.tsx\` — it has no external dependencies besides React and Tailwind.`
            },
            {
                label: '4. Customize It',
                code: `// Change the color palette to match your brand:
// Replace 'pink-500' with your brand color
// Replace 'white/10' with your preferred surface opacity
// Replace rounded-lg with rounded-xl for more rounding

// The neo-brutalist feel comes from:
// - Bold shadow-[4px_4px_0px_#000]
// - Thick border-2 border-black
// - active:translate-y-[2px] (press effect)
// - font-bold uppercase tracking-wider`,
                explanation: `The beauty of this approach: everything is just Tailwind classes. No config files, no theme providers, no build steps. Just CSS utilities you can tweak to match any design system.`
            }
        ]
    };
}
