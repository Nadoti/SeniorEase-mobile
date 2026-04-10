import React from 'react';
import { type TextProps as RNTextProps } from 'react-native';
import { Text } from './Text';

interface HeadingProps extends RNTextProps {
  level?: 1 | 2 | 3;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

const levelVariant = {
  1: 'largeTitle',
  2: 'title',
  3: 'subtitle',
} as const;

export function Heading({ level = 1, children, ...rest }: HeadingProps) {
  return (
    <Text
      variant={levelVariant[level]}
      accessibilityRole="header"
      {...rest}
    >
      {children}
    </Text>
  );
}
