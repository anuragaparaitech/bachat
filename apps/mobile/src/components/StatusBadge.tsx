import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const map = {
  pending: ['#FFF3CF', '#8A5E00', 'Pending'],
  approved: ['#E3F4E7', '#1C6B3A', 'Approved'],
  accepted: ['#E3F4E7', '#1C6B3A', 'Accepted'],
  rejected: ['#FBE0E0', '#A32727', 'Rejected'],
  countered: ['#E3EEFB', '#1F5FA8', 'Countered'],
  active: ['#E3F4E7', '#1C6B3A', 'Active'],
  paused: ['#ECE9DD', '#55605E', 'Paused'],
  reserved: ['#E3EEFB', '#1F5FA8', 'Reserved'],
  sold: ['#E9E9E9', '#444444', 'Sold'],
  expired: ['#EEEEEE', '#777777', 'Expired'],
  withdrawn: ['#EEEEEE', '#777777', 'Withdrawn'],
} as const;

export default function StatusBadge({ status }: { status: keyof typeof map }) {
  const [bg, fg, label] = map[status];
  return (
    <View style={[s.badge, { backgroundColor: bg }]}>
      <Text style={[s.text, { color: fg }]}>● {label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  text: { fontSize: 12, fontWeight: '700' },
});
