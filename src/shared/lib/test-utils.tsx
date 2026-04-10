import { render, type RenderOptions } from '@testing-library/react-native';
import React from 'react';

const MockAccessibilityContext = {
  fontSizeLevel: 'medium',
  fontFamily: 'System',
  fontWeightLevel: 'regular',
  lineHeightLevel: 'normal',
  letterSpacingLevel: 'normal',
  colorFilter: 'none',
  confirmActions: true,
  reinforcedFeedback: true,
  reducedAnimations: false,
  fontSize: (k: any) => 16,
  spacing: (k: any) => 8,
  isLoaded: true,
  setFontSizeLevel: jest.fn(),
  setFontFamily: jest.fn(),
  setFontWeightLevel: jest.fn(),
  setLineHeightLevel: jest.fn(),
  setLetterSpacingLevel: jest.fn(),
  setColorFilter: jest.fn(),
  setConfirmActions: jest.fn(),
  setReinforcedFeedback: jest.fn(),
  setReducedAnimations: jest.fn(),
  resetToDefaults: jest.fn(),
};

const MockThemeContext = {
  theme: {
    primary: '#1E88E5',
    background: '#FAFAFA',
    surface: '#FFFFFF',
    text: '#1C1C1E',
    textSecondary: '#666666',
    border: '#E5E5EA',
    icon: '#8E8E93',
  },
  isDark: false,
  themeMode: 'system',
  setThemeMode: jest.fn(),
};

jest.mock('@/src/core/providers/AccessibilityProvider', () => {
  const actual = jest.requireActual('@/src/core/providers/AccessibilityProvider');
  return {
    ...actual,
    useAccessibility: () => MockAccessibilityContext,
    AccessibilityProvider: ({ children }: any) => <>{children}</>,
  };
});

jest.mock('@/src/core/providers/ThemeProvider', () => {
  const actual = jest.requireActual('@/src/core/providers/ThemeProvider');
  return {
    ...actual,
    useTheme: () => MockThemeContext,
    ThemeProvider: ({ children }: any) => <>{children}</>,
  };
});

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react-native';
export { customRender as render };

