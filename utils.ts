import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Color Manipulation Utilities

export const hexToRgb = (hex: string) => {
    const cleanHex = hex.replace('#', '');
    let r = 0, g = 0, b = 0;
    if (cleanHex.length === 3) {
        r = parseInt(cleanHex[0] + cleanHex[0], 16);
        g = parseInt(cleanHex[1] + cleanHex[1], 16);
        b = parseInt(cleanHex[2] + cleanHex[2], 16);
    } else if (cleanHex.length === 6) {
        r = parseInt(cleanHex.substring(0, 2), 16);
        g = parseInt(cleanHex.substring(2, 4), 16);
        b = parseInt(cleanHex.substring(4, 6), 16);
    }
    return { r, g, b };
};

export const rgbToHex = (rgb: string) => {
    // Handle rgb(r, g, b) or rgba(r, g, b, a) strings
    const values = rgb.match(/\d+/g);
    if (!values || values.length < 3) return '#000000'; // Default fallback

    const r = parseInt(values[0]);
    const g = parseInt(values[1]);
    const b = parseInt(values[2]);

    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

export const getLuminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

export const getContrastRatio = (color1: string, color2: string) => {
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);
    const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
    const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
};

export const getWCAGStatus = (ratio: number) => {
    if (ratio >= 7) return { label: 'AAA', pass: true, color: 'text-green-600' };
    if (ratio >= 4.5) return { label: 'AA', pass: true, color: 'text-green-500' };
    if (ratio >= 3) return { label: 'AA Large', pass: true, color: 'text-yellow-600' };
    return { label: 'Fail', pass: false, color: 'text-red-600' };
};

// Simple auto-fixer: either black or white depending on background
export const getAccessibleTextColor = (bgColor: string): string => {
    const whiteContrast = getContrastRatio(bgColor, '#FFFFFF');
    const blackContrast = getContrastRatio(bgColor, '#000000');
    return whiteContrast > blackContrast ? '#FFFFFF' : '#000000';
};

// --- RANDOMIZER UTILS ---

export const generateRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

export const generateWeightedPalette = () => {
    const roll = Math.random();
    let type: 'best' | 'mid' | 'bad' = 'best';
    let targetMinRatio = 4.5;
    let targetMaxRatio = 21;

    // Logic: 
    // 60% = Super High Contrast (> 12:1)
    // 20% = Standard AA/Good (5:1 to 12:1)
    // 20% = Bad/Fail (< 5:1)

    if (roll > 0.4) { // 0.4 to 1.0 covers 60%
        type = 'best';
        targetMinRatio = 12.0;
        targetMaxRatio = 21.0;
    } else if (roll > 0.2) { // 0.2 to 0.4 covers 20%
        type = 'mid';
        targetMinRatio = 5.0;
        targetMaxRatio = 11.99;
    } else { // 0.0 to 0.2 covers 20%
        type = 'bad';
        targetMinRatio = 1.0;
        targetMaxRatio = 4.9;
    }

    // 1. Generate Background
    const background = generateRandomColor();
    const surface = generateRandomColor();

    // 2. Find Text Color matching target ratio
    let text = generateRandomColor();
    let attempts = 0;

    // Attempt to find a matching color for 100 tries
    // 12:1 is strict, so we allow more attempts
    while (attempts < 100) {
        const ratio = getContrastRatio(background, text);
        if (ratio >= targetMinRatio && ratio <= targetMaxRatio) {
            break;
        }
        text = generateRandomColor();
        attempts++;
    }

    // If we failed to find strict 12:1 after 100 tries, default to black or white to ensure at least readability if 'best' was requested
    if (attempts >= 100 && type === 'best') {
        text = getAccessibleTextColor(background);
    }

    // 3. Generate Accents
    const primary = generateRandomColor();
    const secondary = generateRandomColor();

    // 4. Shadow is usually dark, or brand colored
    const shadow = Math.random() > 0.5 ? '#000000' : secondary;

    return {
        colors: {
            background,
            surface,
            text,
            primary,
            secondary,
            shadow
        },
        type
    };
};