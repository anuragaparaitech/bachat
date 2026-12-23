import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ListingRow from '../../components/ListingRow';
import ScreenHeader from '../../components/ScreenHeader';
import TextField from '../../components/TextField';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { Listing, ListingStatus, deleteListing, getMyListings, updateListing } from '../../services/listingService';

const TABS: ListingStatus[] = ['pending', 'active', 'paused', 'reserved', 'sold'];
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const Act = ({ t, onPress, danger }: { t: string; onPress: () => void; danger?: boolean }) => (
  <Pressable onPress={onPress} style={s.act} accessibilityRole="button">
    <Text style={[s.actT, danger && { color: colors.error }]}>{t}</Text>
  </Pressable>
);

export default function InventoryScreen({ navigation, route }: any) {
  const [tab, setTab] = useState<ListingStatus>(route?.params?.tab ?? 'pending');
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stockFor, setStockFor] = useState<Listing | null>(null);
  const [stock, setStock] = useState('');

  // when another screen sends us to a specific tab
  useEffect(() => {
    if (route?.params?.tab) setTab(route.params.tab);
  }, [route?.params?.tab]);

  const load = useCallback(async () => {
    try {
      setError('');
      setItems(await getMyListings(tab));
    } catch (e: any) {
      setError(getErrorMessage(e, 'Could not load listings'));
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    setLoading(true);
    load();
    return navigation.addListener('focus', load);
  }, [load, navigation]);

  // runs an action, then reloads the list
  const run = async (fn: () => Promise<unknown>, failTitle: string) => {
    try {
      await fn();
      await load();
    } catch (e: any) {
      Alert.alert(failTitle, getErrorMessage(e, 'Please try again'));
    }
  };

  const togglePause = (l: Listing) =>
    run(() => updateListing(l.id, { status: l.status === 'active' ? 'paused' : 'active' }), 'Could not update listing');

  const confirmDelete = (l: Listing) =>
    Alert.alert('Delete listing?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => run(() => deleteListing(l.id), 'Could not delete') },
    ]);

  const openStock = (l: Listing) => {
    setStock(String(l.quantity));
    setStockFor(l);
  };

  const saveStock = () => {
    const n = Number(stock);
    if (stock.trim() === '' || !(n >= 0)) {
      Alert.alert('Invalid quantity', 'Enter a number, 0 or more.');
      return;
    }
    const l = stockFor as Listing;
    setStockFor(null);
    run(() => updateListing(l.id, { quantity: n }), 'Could not update stock');
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="My Inventory" onBack={() => navigation.goBack()} />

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
          keyExtractor={(l) => l.id}
          contentContainerStyle={{ padding: 18, paddingTop: 4 }}
          ListEmptyComponent={
            <Text style={s.empty}>{error ? `${error}.` : `No ${tab} listings.`}</Text>
          }
          renderItem={({ item: l }) => (
            <ListingRow listing={l}>
              <View style={s.acts}>
                <Act t="Edit" onPress={() => navigation.navigate('AddProduct', { listing: l })} />
                <Act t="Stock" onPress={() => openStock(l)} />
                {(l.status === 'active' || l.status === 'paused') && (
                  <Act t={l.status === 'active' ? 'Pause' : 'Resume'} onPress={() => togglePause(l)} />
                )}
                <Act t="Delete" danger onPress={() => confirmDelete(l)} />
              </View>
            </ListingRow>
          )}
        />
      )}

      <Modal visible={!!stockFor} transparent animationType="fade" onRequestClose={() => setStockFor(null)}>
        <View style={s.overlay}>
          <View style={s.sheet}>
            <Text style={s.sh}>Update stock</Text>
            <TextField
              label={`Available quantity (${stockFor?.unit ?? ''})`}
              value={stock}
              onChangeText={setStock}
              keyboardType="decimal-pad"
            />
            <Button title="Save" onPress={saveStock} />
            <Button variant="outline" title="Cancel" onPress={() => setStockFor(null)} />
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
  acts: { flexDirection: 'row', gap: 8, marginTop: 10, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 },
  act: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 8, backgroundColor: colors.surface },
  actT: { fontSize: 12, fontWeight: '700', color: colors.primary },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  sheet: { backgroundColor: colors.white, borderRadius: 16, padding: 18 },
  sh: { fontSize: 18, fontWeight: '800', color: colors.text },
});
