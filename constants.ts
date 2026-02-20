
import { TextureConfig } from './types';

export const DEFAULT_CONFIG: TextureConfig = {
  designSystem: 'neo-brutal',
  techStack: 'tailwind',
  fontFamily: 'Space Grotesk',
  colors: {
    primary: '#FD4D94',   // Neo Pink
    secondary: '#44FFFF', // Neo Cyan
    background: '#050505',// Dark Void
    surface: '#1A1A1A',   // Dark Surface
    text: '#FFFFFF',      // White Text
    shadow: '#FD4D94',    // Pink Shadow for Glow effect
  },
  cardStyle: 'brutal',
  navStyle: 'glass',
  borderRadius: 0,
  borderWidth: 3,

  buttonStyle: 'brutal',
  buttonBorderRadius: 0,
  buttonBorderWidth: 3,

  shadowOffset: 6,
  textureType: 'noise',
  textureOpacity: 40,
  surfaceOpacity: 100,
  glassBlur: 12,

  marqueeSpeed: 20,
  marqueeDirection: 'normal',
  marqueeStyle: 'classic',

  animationType: 'jitter',
  animationSpeed: 1,

  // Physics Defaults (Snappy but slightly bouncy)
  physics: {
    buttons: { mass: 1, tension: 170, friction: 12, magnetic: 0.5 },
    inputs: { elasticity: 0.1, shake: 0, glow: 0.5, spotlight: 200 },
    typography: { weight: 400, slant: 0 },
    badges: { repellant: 50, stiffness: 100 },
    cards: { tilt: 15, glare: 0.5 }
  },

  // Defaults for DS 2.0
  aestheticConfig: {
    neumorphism: { intensity: 50, shape: 'flat', lightSource: 135 },
    glassmorphism: { blur: 16, saturation: 110, borderOpacity: 20 },
    claymorphism: { depth: 10, shadow: '#BFCFE0' },
    retro: { noiseOpacity: 15, pixelSize: 4 }
  },
  overrides: {}
};

export const SYSTEM_PRESETS: Record<string, Partial<TextureConfig>> = {
  'neo-brutal': {
    designSystem: 'neo-brutal',
    fontFamily: 'Space Grotesk',
    borderRadius: 0,
    borderWidth: 3,
    buttonStyle: 'brutal',
    buttonBorderRadius: 0,
    buttonBorderWidth: 3,
    shadowOffset: 6,
    textureType: 'noise',
    cardStyle: 'brutal',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 300, friction: 20, magnetic: 0.5 },
      inputs: { elasticity: 0.1, shake: 0, glow: 0.5, spotlight: 200 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 50, stiffness: 100 },
      cards: { tilt: 15, glare: 0.5 }
    },
    colors: {
      primary: '#FD4D94',
      secondary: '#44FFFF',
      background: '#050505',
      surface: '#1A1A1A',
      text: '#FFFFFF',
      shadow: '#FD4D94',
    }
  },
  'material-3': {
    designSystem: 'material-3',
    techStack: 'mui', // Switch to MUI for best effect
    fontFamily: 'Inter',
    borderRadius: 16,
    borderWidth: 0,
    buttonStyle: 'material-3',
    buttonBorderRadius: 20, // Pill
    buttonBorderWidth: 0,
    shadowOffset: 2, // Low elevation
    textureType: 'none',
    cardStyle: 'material-3',
    navStyle: 'solid',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 100, friction: 20, magnetic: 0 },
      inputs: { elasticity: 0, shake: 0, glow: 0, spotlight: 0 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 0, stiffness: 100 },
      cards: { tilt: 0, glare: 0 }
    },
    colors: {
      primary: '#6750A4', // M3 Purple
      secondary: '#625B71',
      background: '#FFFBFE', // Light surface
      surface: '#F7F2FA', // Surface 1
      text: '#1C1B1F',
      shadow: '#000000',
    }
  },
  'tailwind': {
    designSystem: 'tailwind',
    techStack: 'tailwind',
    fontFamily: 'Inter',
    borderRadius: 8, // rounded-md
    borderWidth: 1,
    buttonStyle: 'tailwind',
    buttonBorderRadius: 6,
    buttonBorderWidth: 1,
    shadowOffset: 4, // shadow-md
    textureType: 'none',
    cardStyle: 'tailwind',
    navStyle: 'minimal',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 150, friction: 20, magnetic: 0 },
      inputs: { elasticity: 0, shake: 0, glow: 0, spotlight: 0 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 0, stiffness: 100 },
      cards: { tilt: 0, glare: 0 }
    },
    colors: {
      primary: '#3B82F6', // Blue 500
      secondary: '#64748B', // Slate 500
      background: '#F9FAFB', // Gray 50
      surface: '#FFFFFF',
      text: '#111827', // Gray 900
      shadow: '#000000',
    }
  },
  'glassmorphism': {
    designSystem: 'glassmorphism',
    fontFamily: 'Outfit',
    borderRadius: 16,
    borderWidth: 1,
    buttonStyle: 'glass',
    buttonBorderRadius: 99,
    buttonBorderWidth: 1,
    shadowOffset: 8,
    textureType: 'none',
    cardStyle: 'glass-frosted',
    surfaceOpacity: 40,
    glassBlur: 20,
    physics: {
      buttons: { mass: 1, tension: 80, friction: 20, magnetic: 0.8 },
      inputs: { elasticity: 0.05, shake: 0, glow: 1, spotlight: 300 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 20, stiffness: 100 },
      cards: { tilt: 20, glare: 1 }
    },
    colors: {
      primary: '#A78BFA',
      secondary: '#F472B6',
      background: '#111827',
      surface: '#FFFFFF',
      text: '#FFFFFF',
      shadow: '#000000',
    }
  },
  'neumorphism': {
    designSystem: 'neumorphism',
    fontFamily: 'Poppins',
    borderRadius: 20,
    borderWidth: 0,
    buttonStyle: 'neu',
    buttonBorderRadius: 20,
    buttonBorderWidth: 0,
    shadowOffset: 10,
    textureType: 'none',
    cardStyle: 'neu-flat',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 2, tension: 100, friction: 40, magnetic: 0 },
      inputs: { elasticity: 0, shake: 0, glow: 0, spotlight: 0 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 0, stiffness: 100 },
      cards: { tilt: 0, glare: 0 }
    },
    colors: {
      primary: '#E0E5EC',
      secondary: '#A3B1C6',
      background: '#E0E5EC',
      surface: '#E0E5EC',
      text: '#4A5568',
      shadow: '#A3B1C6',
    }
  },
  'claymorphism': {
    designSystem: 'claymorphism',
    fontFamily: 'Bungee',
    borderRadius: 32,
    borderWidth: 0,
    buttonStyle: 'clay',
    buttonBorderRadius: 24,
    buttonBorderWidth: 0,
    shadowOffset: 12,
    textureType: 'none',
    cardStyle: 'clay-standard',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 120, friction: 10, magnetic: 0.2 },
      inputs: { elasticity: 0.2, shake: 0, glow: 0, spotlight: 0 },
      typography: { weight: 700, slant: 0 },
      badges: { repellant: 80, stiffness: 80 },
      cards: { tilt: 10, glare: 0.5 }
    },
    colors: {
      primary: '#FF8FAB',
      secondary: '#85E3FF',
      background: '#F0F4F8',
      surface: '#FFFFFF',
      text: '#2D3748',
      shadow: '#BFCFE0',
    }
  },
  'flat': {
    designSystem: 'flat',
    fontFamily: 'Inter',
    borderRadius: 8,
    borderWidth: 0,
    buttonStyle: 'flat',
    buttonBorderRadius: 6,
    buttonBorderWidth: 0,
    shadowOffset: 0,
    textureType: 'none',
    cardStyle: 'soft',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 150, friction: 20, magnetic: 0 },
      inputs: { elasticity: 0, shake: 0, glow: 0, spotlight: 0 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 0, stiffness: 100 },
      cards: { tilt: 0, glare: 0 }
    },
    colors: {
      primary: '#3B82F6',
      secondary: '#10B981',
      background: '#FFFFFF',
      surface: '#F3F4F6',
      text: '#111827',
      shadow: '#000000',
    }
  },
  'glass-2': {
    designSystem: 'glass-2',
    fontFamily: 'Outfit',
    borderRadius: 24,
    borderWidth: 1,
    buttonStyle: 'glass',
    buttonBorderRadius: 99,
    buttonBorderWidth: 1,
    shadowOffset: 8,
    textureType: 'noise',
    cardStyle: 'glass-clear',
    surfaceOpacity: 10,
    glassBlur: 30,
    physics: {
      buttons: { mass: 1.5, tension: 90, friction: 25, magnetic: 0.5 },
      inputs: { elasticity: 0.1, shake: 0, glow: 0.8, spotlight: 250 },
      typography: { weight: 300, slant: 0 },
      badges: { repellant: 30, stiffness: 90 },
      cards: { tilt: 25, glare: 1 }
    },
    colors: {
      primary: '#38bdf8',
      secondary: '#818cf8',
      background: '#0f172a',
      surface: '#FFFFFF',
      text: '#f8fafc',
      shadow: '#000000',
    }
  },
  'tactile': {
    designSystem: 'tactile',
    fontFamily: 'Courier Prime',
    borderRadius: 4,
    borderWidth: 2,
    buttonStyle: 'brutal',
    buttonBorderRadius: 4,
    buttonBorderWidth: 2,
    shadowOffset: 4,
    textureType: 'noise',
    cardStyle: 'retro',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1, tension: 250, friction: 18, magnetic: 0 },
      inputs: { elasticity: 0, shake: 5, glow: 0, spotlight: 0 },
      typography: { weight: 700, slant: 0 },
      badges: { repellant: 0, stiffness: 200 },
      cards: { tilt: 5, glare: 0 }
    },
    colors: {
      primary: '#d97706',
      secondary: '#65a30d',
      background: '#fef3c7',
      surface: '#fffbeb',
      text: '#451a03',
      shadow: '#451a03',
    }
  },
  'pixel': {
    designSystem: 'pixel',
    fontFamily: 'VT323',
    borderRadius: 0,
    borderWidth: 4,
    buttonStyle: 'pixel',
    buttonBorderRadius: 0,
    buttonBorderWidth: 4,
    shadowOffset: 8,
    textureType: 'grid',
    cardStyle: 'pixel',
    surfaceOpacity: 100,
    glassBlur: 0,
    physics: {
      buttons: { mass: 0.5, tension: 400, friction: 25, magnetic: 0 },
      inputs: { elasticity: 0, shake: 10, glow: 0, spotlight: 0 },
      typography: { weight: 400, slant: 0 },
      badges: { repellant: 0, stiffness: 400 },
      cards: { tilt: 0, glare: 0 }
    },
    colors: {
      primary: '#ef4444',
      secondary: '#3b82f6',
      background: '#e5e5f7',
      surface: '#ffffff',
      text: '#000000',
      shadow: '#000000',
    }
  },
  'holographic': {
    designSystem: 'holographic',
    fontFamily: 'Righteous',
    borderRadius: 16,
    borderWidth: 1,
    buttonStyle: 'holographic',
    buttonBorderRadius: 16,
    buttonBorderWidth: 1,
    shadowOffset: 12,
    textureType: 'diagonal',
    cardStyle: 'holographic',
    surfaceOpacity: 20,
    glassBlur: 10,
    physics: {
      buttons: { mass: 0.8, tension: 120, friction: 15, magnetic: 0.6 },
      inputs: { elasticity: 0.15, shake: 0, glow: 1, spotlight: 300 },
      typography: { weight: 500, slant: 0 },
      badges: { repellant: 40, stiffness: 100 },
      cards: { tilt: 30, glare: 1 }
    },
    colors: {
      primary: '#d946ef',
      secondary: '#06b6d4',
      background: '#000000',
      surface: '#18181b',
      text: '#ffffff',
      shadow: '#d946ef',
    }
  },
  'bento': {
    designSystem: 'bento',
    fontFamily: 'Inter',
    borderRadius: 24,
    borderWidth: 0,
    buttonStyle: 'soft',
    buttonBorderRadius: 12,
    buttonBorderWidth: 0,
    shadowOffset: 4,
    textureType: 'none',
    cardStyle: 'bento',
    surfaceOpacity: 100,
    physics: {
      buttons: { mass: 1.2, tension: 180, friction: 22, magnetic: 0.3 },
      inputs: { elasticity: 0.1, shake: 0, glow: 0, spotlight: 100 },
      typography: { weight: 500, slant: 0 },
      badges: { repellant: 20, stiffness: 150 },
      cards: { tilt: 5, glare: 0 }
    },
    colors: {
      primary: '#334155',
      secondary: '#94a3b8',
      background: '#f1f5f9',
      surface: '#ffffff',
      text: '#0f172a',
      shadow: '#94a3b8',
    }
  }
};
