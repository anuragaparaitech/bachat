import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './colors';

type Props = { title: string; onBack?: () => void };

// White top bar with a back arrow and a centered title, like the design
export default function ScreenHeader({ title, onBack }: Props) {
  return (
    <View style={s.bar}>
      <Pressable onPress={onBack} disabled={!onBack} hitSlop={12} accessibilityLabel="Go back" style={s.side}>
        {onBack ? <Text style={s.arrow}>‹</Text> : null}
      </Pressable>
      <Text style={s.title}>{title}</Text>
      <View style={s.side} />
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 8,
  },
  side: { width: 44, alignItems: 'center', justifyContent: 'center' },
  arrow: { fontSize: 34, color: colors.text, lineHeight: 38 },
  title: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '700', color: colors.text },
});
