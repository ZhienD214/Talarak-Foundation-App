import { COLORS } from './data';

export const zooTheme = {
  colors: {
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    accent: COLORS.accent,
    gold: COLORS.gold,
    waterBlue: COLORS.waterBlue,
    success: COLORS.success,
    warning: COLORS.warning,
    danger: COLORS.danger,
    background: COLORS.background,
    sand: COLORS.sand,
    grass: COLORS.green,
    text: COLORS.text,
    textLight: COLORS.textLight,
    white: COLORS.white,
  },
  radii: {
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
  },
  shadows: {
    soft: {
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    card: {
      shadowColor: '#000',
      shadowOpacity: 0.18,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 6,
    },
  },
};

