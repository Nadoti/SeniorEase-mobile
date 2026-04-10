import { useTheme } from '@/src/core/providers/ThemeProvider';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';

interface AvatarProps {
  name: string;
  imageUri?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = { sm: 40, md: 56, lg: 80 };

export function Avatar({ name, imageUri, size = 'md' }: AvatarProps) {
  const { theme } = useTheme();
  const dim = sizeMap[size];

  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((n) => n.charAt(0).toUpperCase())
    .join('');

  if (imageUri) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={{ width: dim, height: dim, borderRadius: dim / 2 }}
        accessible
        accessibilityLabel={`Foto de ${name}`}
      />
    );
  }

  return (
    <View
      style={[
        styles.fallback,
        {
          width: dim,
          height: dim,
          borderRadius: dim / 2,
          backgroundColor: theme.primaryContainer,
        },
      ]}
      accessible
      accessibilityLabel={`Avatar de ${name}`}
    >
      <Text
        variant={size === 'lg' ? 'title' : size === 'md' ? 'subtitle' : 'label'}
        weight="bold"
        color={theme.primary}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
