import React, { useState } from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import TextField from '../../components/TextField';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { OfferListing, createOffer } from '../../services/offerService';
import {
  convertQuantity,
  formatINR,
  formatPricePerUnit,
  formatQuantity,
  normalizeUnit,
  unitLabel,
} from '../../utils';

const QUICK_PERCENTS = [5, 10, 15];

// Open it from the product details screen:
// navigation.navigate('Offer', { listing: { id, title, sellingPrice, unit, quantity, imageUrls, pack } })
export default function OfferScreen({ navigation, route }: any) {
  const listing: OfferListing = route.params.listing;
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const p = Number(price);
  const q = Number(qty);
  const total = p > 0 && q > 0 ? p * q : 0;
  const percentBelow = p > 0 ? Math.round((1 - p / listing.sellingPrice) * 100) : 0;

  // Hint like "≈ 10 boxes" when the pack info is known (tiles)
  const u = normalizeUnit(listing.unit);
  const altUnit = u === 'sq_ft' ? 'boxes' : u === 'boxes' ? 'sq_ft' : null;
  const alt = u && altUnit && q > 0 ? convertQuantity(q, u, altUnit, listing.pack) : null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!(p > 0)) e.price = 'Enter your offer price';
    else if (p >= listing.sellingPrice) {
      e.price = `Offer must be below the asking price (${formatINR(listing.sellingPrice)})`;
    }
    if (!(q > 0)) e.qty = 'Enter the quantity you need';
    else if (q > listing.quantity) e.qty = `Only ${formatQuantity(listing.quantity, listing.unit)} available`;
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const send = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      await createOffer({ listingId: listing.id, price: p, quantity: q, message: message.trim() || undefined });
      Alert.alert('Offer sent', 'The seller will reply soon. You can see it in your notifications.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e: any) {
      Alert.alert('Could not send offer', getErrorMessage(e, 'Please try again'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Make an Offer" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c} keyboardShouldPersistTaps="handled">
        <View style={s.product}>
          {listing.imageUrls?.[0] ? (
            <Image source={{ uri: listing.imageUrls[0] }} style={s.img} />
          ) : (
            <View style={[s.img, s.ph]}>
              <Text style={{ fontSize: 24 }}>🧱</Text>
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={s.title} numberOfLines={2}>{listing.title}</Text>
            <Text style={s.ask}>Asking {formatPricePerUnit(listing.sellingPrice, listing.unit)}</Text>
            <Text style={s.avail}>{formatQuantity(listing.quantity, listing.unit)} available</Text>
          </View>
        </View>

        <TextField
          label={`Your price per ${unitLabel(listing.unit, 1)} (₹)`}
          placeholder="Enter your offer"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          error={err.price}
        />
        <View style={s.chips}>
          {QUICK_PERCENTS.map((pc) => {
            const v = Math.round(listing.sellingPrice * (1 - pc / 100) * 100) / 100;
            return (
              <Pressable key={pc} onPress={() => setPrice(String(v))} style={s.chip} accessibilityRole="button">
                <Text style={s.chipT}>{formatINR(v)} (-{pc}%)</Text>
              </Pressable>
            );
          })}
        </View>

        <TextField
          label={`Quantity (${unitLabel(listing.unit)})`}
          placeholder="How much do you need?"
          value={qty}
          onChangeText={setQty}
          keyboardType="decimal-pad"
          error={err.qty}
        />
        {alt != null && altUnit && <Text style={s.hint}>≈ {formatQuantity(Math.round(alt * 10) / 10, altUnit)}</Text>}

        <TextField
          label="Message to seller (optional)"
          placeholder="e.g. I can pick up this weekend"
          value={message}
          onChangeText={setMessage}
          multiline
        />

        {total > 0 && (
          <View style={s.sum}>
            <Text style={s.sumL}>Your total offer</Text>
            <Text style={s.sumV}>{formatINR(total)}</Text>
            {percentBelow > 0 && <Text style={s.sumS}>{percentBelow}% below the asking price</Text>}
          </View>
        )}

        <Button title="Send Offer" onPress={send} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, paddingBottom: 40 },
  product: { flexDirection: 'row', gap: 12, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12 },
  img: { width: 72, height: 72, borderRadius: 10 },
  ph: { backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '700', color: colors.text, fontSize: 15 },
  ask: { color: colors.primary, fontWeight: '800', marginTop: 4 },
  avail: { color: colors.muted, fontSize: 12, marginTop: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: colors.surface },
  chipT: { fontSize: 12, fontWeight: '600', color: colors.text },
  hint: { color: colors.muted, fontSize: 12, marginTop: 4 },
  sum: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14, marginTop: 16, alignItems: 'center' },
  sumL: { color: colors.muted, fontSize: 12 },
  sumV: { color: colors.primary, fontSize: 24, fontWeight: '800', marginTop: 2 },
  sumS: { color: colors.muted, fontSize: 12, marginTop: 2 },
});

