export const palette = {
  primary50: '#E3F2FD',
  primary100: '#BBDEFB',
  primary200: '#90CAF9',
  primary300: '#64B5F6',
  primary400: '#42A5F5',
  primary500: '#2196F3',
  primary600: '#1E88E5',
  primary700: '#1976D2',
  primary800: '#1565C0',
  primary900: '#0D47A1',

  secondary50: '#EDE7F6',
  secondary100: '#D1C4E9',
  secondary200: '#B39DDB',
  secondary300: '#9575CD',
  secondary400: '#7E57C2',
  secondary500: '#673AB7',
  secondary600: '#5E35B1',
  secondary700: '#512DA8',

  neutral0: '#FFFFFF',
  neutral50: '#FAFAFA',
  neutral100: '#F5F5F5',
  neutral200: '#EEEEEE',
  neutral300: '#E0E0E0',
  neutral400: '#BDBDBD',
  neutral500: '#9E9E9E',
  neutral600: '#757575',
  neutral700: '#616161',
  neutral800: '#424242',
  neutral900: '#212121',
  neutral950: '#121212',

  success: '#2E7D32',
  successLight: '#E8F5E9',
  warning: '#F57F17',
  warningLight: '#FFF8E1',
  error: '#C62828',
  errorLight: '#FFEBEE',
  info: '#1565C0',
  infoLight: '#E3F2FD',
} as const;

export interface AppTheme {
  background: string;
  surface: string;
  surfaceElevated: string;
  primary: string;
  primaryContainer: string;
  secondary: string;
  secondaryContainer: string;
  text: string;
  textSecondary: string;
  textDisabled: string;
  border: string;
  borderFocused: string;
  icon: string;
  iconActive: string;
  tabBar: string;
  tabBarBorder: string;
  success: string;
  successContainer: string;
  warning: string;
  warningContainer: string;
  error: string;
  errorContainer: string;
  info: string;
  infoContainer: string;
  overlay: string;
  cardShadow: string;
}

export const lightTheme: AppTheme = {
  background: palette.neutral0,
  surface: palette.neutral50,
  surfaceElevated: palette.neutral0,
  primary: palette.primary600,
  primaryContainer: palette.primary100,
  secondary: palette.secondary500,
  secondaryContainer: palette.secondary100,
  text: palette.neutral900,
  textSecondary: palette.neutral600,
  textDisabled: palette.neutral400,
  border: palette.neutral300,
  borderFocused: palette.primary500,
  icon: palette.neutral700,
  iconActive: palette.primary600,
  tabBar: palette.neutral0,
  tabBarBorder: palette.neutral200,
  success: palette.success,
  successContainer: palette.successLight,
  warning: palette.warning,
  warningContainer: palette.warningLight,
  error: palette.error,
  errorContainer: palette.errorLight,
  info: palette.info,
  infoContainer: palette.infoLight,
  overlay: 'rgba(0, 0, 0, 0.5)',
  cardShadow: 'rgba(0, 0, 0, 0.08)',
};

export const darkTheme: AppTheme = {
  background: palette.neutral950,
  surface: palette.neutral900,
  surfaceElevated: palette.neutral800,
  primary: palette.primary400,
  primaryContainer: palette.primary900,
  secondary: palette.secondary300,
  secondaryContainer: palette.secondary700,
  text: palette.neutral100,
  textSecondary: palette.neutral400,
  textDisabled: palette.neutral600,
  border: palette.neutral700,
  borderFocused: palette.primary400,
  icon: palette.neutral400,
  iconActive: palette.primary400,
  tabBar: palette.neutral900,
  tabBarBorder: palette.neutral800,
  success: '#81C784',
  successContainer: '#1B3A1B',
  warning: '#FFB74D',
  warningContainer: '#3E2A05',
  error: '#EF5350',
  errorContainer: '#3E0A0A',
  info: '#64B5F6',
  infoContainer: '#0A243E',
  overlay: 'rgba(0, 0, 0, 0.7)',
  cardShadow: 'rgba(0, 0, 0, 0.3)',
};

export const fontSizeScale = {
  small: { xs: 14, sm: 16, base: 18, md: 20, lg: 24, xl: 28, xxl: 34 },
  medium: { xs: 16, sm: 18, base: 20, md: 22, lg: 28, xl: 32, xxl: 40 },
  large: { xs: 18, sm: 20, base: 24, md: 26, lg: 32, xl: 38, xxl: 48 },
  extraLarge: { xs: 22, sm: 24, base: 28, md: 30, lg: 36, xl: 44, xxl: 54 },
} as const;

export type FontSizeLevel = keyof typeof fontSizeScale;
export type FontSizeKey = keyof (typeof fontSizeScale)['medium'];

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const lineHeightMultiplier = {
  tight: 1.3,
  normal: 1.5,
  relaxed: 1.7,
  loose: 2.0,
};

export const spacingScale = {
  compact: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 },
  normal: { xs: 6, sm: 12, md: 16, lg: 24, xl: 32, xxl: 40 },
  relaxed: { xs: 8, sm: 16, md: 24, lg: 32, xl: 40, xxl: 52 },
} as const;

export type SpacingLevel = keyof typeof spacingScale;
export type SpacingKey = keyof (typeof spacingScale)['normal'];

export const touchableMinSize = 48;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const elevation = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const animation = {
  fast: 150,
  normal: 250,
  slow: 400,
};
