import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';
import { colors } from './colors';
import type { Listing } from '../services/listingService';

type Props = { listing: Listing; onPress?: () => void; children?: React.ReactNode };

export default function ListingRow({ listing: l, onPress, children }: Props) {
  return (
    <View style={s.card}>
      <Pressable onPress={onPress} style={s.top}>
        {l.imageUrls[0] ? (
          <Image source={{ uri: l.imageUrls[0] }} style={s.img} />
        ) : (
          <View style={[s.img, s.ph]}>
            <Text style={{ fontSize: 22 }}>🧱</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={s.t} numberOfLines={1}>{l.title}</Text>
          <Text style={s.p}>₹{l.sellingPrice} / {l.unit}</Text>
          <Text style={s.q}>{l.quantity} {l.unit} available</Text>
        </View>
        <StatusBadge status={l.status} />
      </Pressable>
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12, marginTop: 10 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  img: { width: 60, height: 60, borderRadius: 10 },
  ph: { backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  t: { fontWeight: '700', color: colors.text, fontSize: 14 },
  p: { color: colors.primary, fontWeight: '800', marginTop: 2 },
  q: { color: colors.muted, fontSize: 12, marginTop: 2 },
});
