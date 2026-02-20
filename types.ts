
import React from 'react';

export type FontFamily = 'Space Grotesk' | 'Inter' | 'Courier Prime' | 'Playfair Display' | 'Outfit' | 'Poppins' | 'Bungee' | 'Righteous' | 'VT323';
export type CardStyle = 'brutal' | 'soft' | 'retro' | 'bauhaus' | 'glass-frosted' | 'glass-clear' | 'clay-standard' | 'neu-pressed' | 'neu-flat' | 'pixel' | 'holographic' | 'bento' | 'outline' | 'material-3' | 'tailwind';
export type ButtonStyle = 'brutal' | 'glass' | 'neu' | 'clay' | 'flat' | 'outline' | 'ghost' | 'soft' | 'pixel' | 'holographic' | 'material-3' | 'tailwind';
export type NavStyle = 'glass' | 'solid' | 'floating' | 'minimal';
export type TextureType = 'noise' | 'dots' | 'grid' | 'diagonal' | 'none';

export type DesignSystem = 'neo-brutal' | 'glassmorphism' | 'neumorphism' | 'claymorphism' | 'flat' | 'glass-2' | 'tactile' | 'pixel' | 'holographic' | 'bento' | 'material-3' | 'tailwind' | 'retro' | 'brutal';

export type TitleAnimation = 'jitter' | 'bounce' | 'glitch' | 'pulse' | 'wave' | 'none';
export type MarqueeStyle = 'classic' | 'wavy' | 'parallax' | 'vertical';

export type Tier = 'basic' | 'intermediate' | 'pro';
export type TechStack = 'tailwind' | 'mui' | 'css-modules';

export interface ColorPalette {
  primary: string;    // Main brand color (Buttons, Highlights)
  secondary: string;  // Accent color
  background: string; // Page background
  surface: string;    // Card background
  text: string;       // Text and Borders
  shadow: string;     // Shadow color
}

export interface TextureConfig {
  designSystem: DesignSystem;
  techStack: TechStack;

  // Typography
  fontFamily: FontFamily;

  // Colors
  colors: ColorPalette;

  // Layout & Shape
  cardStyle: CardStyle;
  navStyle: NavStyle;
  borderRadius: number; // px
  borderWidth: number; // px

  // Button Generator
  buttonStyle: ButtonStyle;
  buttonBorderRadius: number;
  buttonBorderWidth: number;

  // Effects
  shadowOffset: number; // px
  textureType: TextureType;
  textureOpacity: number; // 0-100
  surfaceOpacity: number; // 0-100 (General transparency)

  // Glass (Specifics)
  glassBlur: number;

  // Motion (Intermediate)
  marqueeSpeed: number; // seconds
  marqueeDirection: 'normal' | 'reverse';
  marqueeStyle: MarqueeStyle;

  // Title Animation
  animationType: TitleAnimation;
  animationSpeed: number; // 0.1 to 5

  // Physics (Pro)
  // Physics (Pro)
  physics: {
    buttons: { mass: number; tension: number; friction: number; magnetic: number };
    inputs: { elasticity: number; shake: number; glow: number; spotlight: number };
    typography: { weight: number; slant: number };
    badges: { repellant: number; stiffness: number }; // Next step
    cards: { tilt: number; glare: number };
    navbar: { refraction: number }; // Phase 2
    sidebar: { push: number }; // Phase 2
    tabs: { elasticity: number }; // Phase 2
    modals: { depth: number }; // Phase 2
    charts: { morph: number }; // Phase 3
    stats: { odometer: number }; // Phase 3  
    upload: { vortex: number }; // Phase 3
  };

  // --- COMPONENT CONTROLS (Standardized) ---
  // Essentials
  inputVariant?: 'standard' | 'filled' | 'underline';
  inputSize?: 's' | 'm' | 'l';
  hasLabel?: boolean;
  labelText?: string;
  hasError?: boolean;
  disabled?: boolean;
  selectionSize?: 's' | 'm' | 'l';
  badgeVariant?: 'brand' | 'accent' | 'outline' | 'ghost';
  badgeStatus?: 'success' | 'warning' | 'error' | 'info';
  avatarSize?: 'xs' | 's' | 'm' | 'l' | 'xl';
  avatarStatus?: 'online' | 'offline' | 'busy' | 'away';
  dividerOrientation?: 'horizontal' | 'vertical';
  dividerText?: string;

  // Navigation
  navbarPosition?: 'static' | 'fixed' | 'sticky';
  navbarTransparent?: boolean;
  sidebarCollapsed?: boolean;
  sidebarVariant?: 'default' | 'floating';
  tabVariant?: 'line' | 'pill' | 'card';
  tabJustify?: 'start' | 'center' | 'end';
  breadcrumbSeparator?: 'slash' | 'chevron' | 'dot';

  // Feedback
  alertVariant?: 'info' | 'success' | 'warning' | 'error';
  alertTitle?: string;
  toastPosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  modalSize?: 's' | 'm' | 'l' | 'xl' | 'full';
  progressValue?: number;
  progressSize?: 's' | 'm' | 'l';
  progressIndeterminate?: boolean;

  // Data Entry
  sliderMin?: number;
  sliderMax?: number;
  sliderStep?: number;
  selectPlaceholder?: string;
  selectSearchable?: boolean;

  // Data Display
  chartType?: 'bar' | 'line' | 'area' | 'pie';
  chartLegend?: boolean;
  chartGrid?: boolean;
  chartLoading?: boolean;
  statsTitle?: string;
  statsValue?: string;
  statsTrend?: number;
  tableStriped?: boolean;
  tableHover?: boolean;
  listDensity?: 'comfortable' | 'compact';
  accordionVariant?: 'default' | 'bordered';
  accordionSeparators?: boolean;

  // --- DESIGN SYSTEM 2.0 ---
  aestheticConfig: {
    neumorphism: {
      intensity: number;
      shape: 'flat' | 'concave' | 'convex';
      lightSource: number;
      // Pro
      glowIntensity?: number; // 0-100 (Color bleed)
      surfaceCurve?: 'flat' | 'concave' | 'convex'; // Explicit curvature control
    };
    glassmorphism: {
      blur: number;
      saturation: number;
      borderOpacity: number;
      // Pro
      chromaticAberration?: number; // 0-20px (RGB shift)
      refraction?: number; // 0-20px (Distortion)
      noiseOpacity?: number; // 0-50% (Texture)
    };
    claymorphism: {
      depth: number;
      shadow: string;
      // Pro
      gloss?: number; // 0-100 (Specular highlight)
      texture?: 'smooth' | 'rough' | 'sand'; // Surface finish
    };
    retro: {
      noiseOpacity: number;
      pixelSize: number;
      // Pro
      scanlines?: number; // 0-100 opacity
      phosphorBleed?: number; // 0-20px glow
      crtCurve?: number; // 0-10 curvature
    };
    brutalism?: { // New section for Brutalism specific pro tweaks
      shadowPattern?: 'solid' | 'dots' | 'lines';
      paperTexture?: number; // 0-100 opacity
    };
  };

  // --- COMPONENT TRANSFORMS (Phase 13) ---
  transform?: {
    rotate: number; // deg
    scale: number;  // multiplier (1 = 100%)
    skewX: number;  // deg
    skewY: number;  // deg
  };

  overrides: Record<string, Partial<TextureConfig>>;
}

export interface SavedTheme {
  id: string;
  name: string;
  config: TextureConfig;
  createdAt: number;
}

export interface ComponentProps {
  config: TextureConfig;
}

// --- NEW CATALOG TYPES ---
export type Category = 'Essentials' | 'Navigation' | 'Data Display' | 'Feedback' | 'Data Entry' | 'Social' | 'Advanced';
export type ComponentStatus = 'active' | 'soon';

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: ComponentStatus;
  icon: React.ElementType;
  colSpan?: number; // 1 or 2
  level: Tier; // 'basic' | 'intermediate' | 'pro'
}

// --- HANDOFF TYPES ---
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

// --- APP TYPES ---
export interface PreviewProps {
  config: TextureConfig;
  isInspectorMode: boolean;
  activeTier?: Tier;
  onTierChange?: (tier: Tier) => void;
  onNavigate: (id: string) => void;
}
