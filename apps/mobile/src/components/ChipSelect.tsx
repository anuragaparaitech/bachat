import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './colors';

type Props = {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
};

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export default function ChipSelect({ label, options, value, onChange, error }: Props) {
  return (
    <View style={{ marginTop: 14 }}>
      <Text style={s.label}>{label}</Text>
      <View style={s.row}>
        {options.map((o) => (
          <Pressable key={o} onPress={() => onChange(o)} accessibilityRole="button" style={[s.chip, value === o && s.on]}>
            <Text style={[s.t, value === o && s.tOn]}>{cap(o)}</Text>
          </Pressable>
        ))}
      </View>
      {!!error && <Text style={s.err}>{error}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 12, fontWeight: '600', color: colors.muted, marginBottom: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface },
  on: { backgroundColor: colors.primary },
  t: { fontWeight: '600', color: colors.text, fontSize: 13 },
  tOn: { color: colors.white },
  err: { color: colors.error, fontSize: 12, marginTop: 4 },
});
