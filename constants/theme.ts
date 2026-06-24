/**
 * Streakrat Theme System
 * Defines core design tokens for Colors, Typography, Spacing, and Border Radius.
 */

export const Colors = {
  light: {
    primary: '#7c3aed', // Purple (violet-600)
    secondary: '#f97316', // Orange (orange-500)
    success: '#10b981', // Green (emerald-500)
    warning: '#f59e0b', // Yellow (amber-500)
    danger: '#ef4444', // Red (red-500)
    background: '#f8fafc', // Light slate background
    surface: '#ffffff', // White card backgrounds
    border: '#e2e8f0', // Light border lines
    textPrimary: '#0f172a', // Dark slate text
    textSecondary: '#64748b', // Slate description text
  },
  dark: {
    primary: '#a78bfa', // Light Purple (violet-400)
    secondary: '#fb923c', // Light Orange (orange-400)
    success: '#34d399', // Light Green (emerald-400)
    warning: '#fbbf24', // Light Yellow (amber-400)
    danger: '#f87171', // Light Red (red-400)
    background: '#0f172a', // Dark slate background
    surface: '#1e293b', // Slate card backgrounds
    border: '#334155', // Dark border lines
    textPrimary: '#f8fafc', // Light slate text
    textSecondary: '#94a3b8', // Gray description text
  },
} as const;

export const Typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 22,
    lg: 24,
    xl: 30,
    xxl: 38,
  },
};

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const Shadows = {
  low: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  high: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
};
