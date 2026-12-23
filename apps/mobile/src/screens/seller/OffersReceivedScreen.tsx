import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import StatusBadge from '../../components/StatusBadge';
import TextField from '../../components/TextField';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { Offer, OfferAction, OfferStatus, getOffersReceived, respondToOffer } from '../../services/offerService';
import { formatINR, formatPricePerUnit, formatQuantity, timeAgo, unitLabel } from '../../utils';

const TABS: OfferStatus[] = ['pending', 'accepted', 'countered', 'rejected'];
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const Act = ({ t, onPress, kind }: { t: string; onPress: () => void; kind?: 'main' | 'danger' }) => (
  <Pressable onPress={onPress} accessibilityRole="button" style={[s.act, kind === 'main' && s.actMain]}>
    <Text style={[s.actT, kind === 'main' && { color: colors.white }, kind === 'danger' && { color: colors.error }]}>{t}</Text>
  </Pressable>
);

export default function OffersReceivedScreen({ navigation }: any) {
  const [tab, setTab] = useState<OfferStatus>('pending');
  const [items, setItems] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [counterFor, setCounterFor] = useState<Offer | null>(null);
  const [cPrice, setCPrice] = useState('');
  const [cQty, setCQty] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      setItems(await getOffersReceived(tab));
    } catch (e: any) {
      setError(getErrorMessage(e, 'Could not load offers'));
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    setLoading(true);
    load();
    return navigation.addListener('focus', load);
  }, [load, navigation]);

  const respond = async (o: Offer, action: OfferAction, counter?: { price: number; quantity: number }) => {
    try {
      await respondToOffer(o.id, action, counter);
      await load();
    } catch (e: any) {
      Alert.alert('Could not update offer', getErrorMessage(e, 'Please try again'));
    }
  };

  const confirm = (o: Offer, action: 'accept' | 'reject') =>
    Alert.alert(
      action === 'accept' ? 'Accept this offer?' : 'Reject this offer?',
      `${o.buyerName} offered ${formatPricePerUnit(o.offeredPrice, o.unit)} for ${formatQuantity(o.quantity, o.unit)} (${formatINR(o.offeredPrice * o.quantity)}).`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: action === 'accept' ? 'Accept' : 'Reject',
          style: action === 'reject' ? 'destructive' : 'default',
          onPress: () => respond(o, action),
        },
      ]
    );

  const openCounter = (o: Offer) => {
    setCPrice(String(o.offeredPrice));
    setCQty(String(o.quantity));
    setCounterFor(o);
  };

  const sendCounter = () => {
    const price = Number(cPrice);
    const quantity = Number(cQty);
    if (!(price > 0) || !(quantity > 0)) {
      Alert.alert('Check your counter offer', 'Enter a price and a quantity above 0.');
      return;
    }
    const o = counterFor as Offer;
    setCounterFor(null);
    respond(o, 'counter', { price, quantity });
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Offers Received" onBack={() => navigation.goBack()} />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabs}>
          {TABS.map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} style={[s.tab, tab === t && s.tabOn]} accessibilityRole="button">
              <Text style={[s.tabT, tab === t && s.tabTOn]}>{cap(t)}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(o) => o.id}
          contentContainerStyle={{ padding: 18, paddingTop: 4 }}
          ListEmptyComponent={<Text style={s.empty}>{error ? `${error}.` : `No ${tab} offers.`}</Text>}
          renderItem={({ item: o }) => (
            <View style={s.card}>
              <View style={s.top}>
                {o.imageUrl ? (
                  <Image source={{ uri: o.imageUrl }} style={s.img} />
                ) : (
                  <View style={[s.img, s.ph]}>
                    <Text style={{ fontSize: 20 }}>🧱</Text>
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={s.title} numberOfLines={1}>{o.listingTitle}</Text>
                  <Text style={s.buyer}>{o.buyerName} · {timeAgo(o.createdAt)}</Text>
                </View>
                <StatusBadge status={o.status} />
              </View>

              <View style={s.rows}>
                <View style={s.row}>
                  <Text style={s.k}>Asking price</Text>
                  <Text style={s.v}>{formatPricePerUnit(o.askingPrice, o.unit)}</Text>
                </View>
                <View style={s.row}>
                  <Text style={s.k}>Offer</Text>
                  <Text style={[s.v, { color: colors.primary }]}>{formatPricePerUnit(o.offeredPrice, o.unit)}</Text>
                </View>
                <View style={s.row}>
                  <Text style={s.k}>Quantity</Text>
                  <Text style={s.v}>{formatQuantity(o.quantity, o.unit)}</Text>
                </View>
                <View style={s.row}>
                  <Text style={s.k}>Total</Text>
                  <Text style={s.v}>{formatINR(o.offeredPrice * o.quantity)}</Text>
                </View>
                {o.counterPrice != null && (
                  <View style={s.row}>
                    <Text style={s.k}>Your counter</Text>
                    <Text style={s.v}>
                      {formatPricePerUnit(o.counterPrice, o.unit)}
                      {o.counterQuantity != null ? ` × ${formatQuantity(o.counterQuantity, o.unit)}` : ''}
                    </Text>
                  </View>
                )}
              </View>
              {!!o.message && <Text style={s.msg}>“{o.message}”</Text>}

              {o.status === 'pending' && (
                <View style={s.acts}>
                  <Act t="Accept" kind="main" onPress={() => confirm(o, 'accept')} />
                  <Act t="Counter" onPress={() => openCounter(o)} />
                  <Act t="Reject" kind="danger" onPress={() => confirm(o, 'reject')} />
                </View>
              )}
            </View>
          )}
        />
      )}

      <Modal visible={!!counterFor} transparent animationType="fade" onRequestClose={() => setCounterFor(null)}>
        <View style={s.overlay}>
          <View style={s.sheet}>
            <Text style={s.sh}>Counter offer</Text>
            <TextField
              label={`Your price per ${unitLabel(counterFor?.unit ?? '', 1)} (₹)`}
              value={cPrice}
              onChangeText={setCPrice}
              keyboardType="decimal-pad"
            />
            <TextField
              label={`Quantity (${unitLabel(counterFor?.unit ?? '')})`}
              value={cQty}
              onChangeText={setCQty}
              keyboardType="decimal-pad"
            />
            <Button title="Send Counter Offer" onPress={sendCounter} />
            <Button variant="outline" title="Cancel" onPress={() => setCounterFor(null)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  tabs: { paddingHorizontal: 18, paddingVertical: 12, gap: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface },
  tabOn: { backgroundColor: colors.primary },
  tabT: { fontWeight: '700', color: colors.text, fontSize: 13 },
  tabTOn: { color: colors.white },
  card: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12, marginTop: 10 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  img: { width: 52, height: 52, borderRadius: 10 },
  ph: { backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '700', color: colors.text, fontSize: 14 },
  buyer: { color: colors.muted, fontSize: 12, marginTop: 2 },
  rows: { marginTop: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  k: { color: colors.muted, fontSize: 13 },
  v: { color: colors.text, fontSize: 13, fontWeight: '700' },
  msg: { color: colors.muted, fontStyle: 'italic', marginTop: 6, fontSize: 13 },
  acts: { flexDirection: 'row', gap: 8, marginTop: 12 },
  act: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10, backgroundColor: colors.surface },
  actMain: { backgroundColor: colors.primary },
  actT: { fontSize: 13, fontWeight: '700', color: colors.primary },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  sheet: { backgroundColor: colors.white, borderRadius: 16, padding: 18 },
  sh: { fontSize: 18, fontWeight: '800', color: colors.text },
});
