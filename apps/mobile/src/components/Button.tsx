import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './colors';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'outline';
  loading?: boolean;
  disabled?: boolean;
};

export default function Button({ title, onPress, variant = 'primary', loading, disabled }: Props) {
  const off = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      style={[s.base, s[variant], off && { opacity: 0.5 }]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? colors.primary : colors.white} />
      ) : (
        <Text
          style={[
            s.text,
            variant === 'outline' && { color: colors.primary },
            variant === 'accent' && { color: colors.text },
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: { height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  primary: { backgroundColor: colors.primary },
  accent: { backgroundColor: colors.accent },
  outline: { borderWidth: 1.5, borderColor: colors.primary, backgroundColor: colors.white },
  text: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
