import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ListingRow from '../../components/ListingRow';
import ScreenHeader from '../../components/ScreenHeader';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { Listing, ListingStatus, getMyListings } from '../../services/listingService';

export default function SellerDashboardScreen({ navigation }: any) {
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      setItems(await getMyListings());
    } catch (e: any) {
      setError(getErrorMessage(e, 'Could not load your listings'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    // reload every time the seller comes back to this screen
    return navigation.addListener('focus', load);
  }, [load, navigation]);

  const count = (st: ListingStatus) => items.filter((i) => i.status === st).length;
  const stats: [string, number][] = [
    ['Total listings', items.length],
    ['Active', count('active')],
    ['Pending', count('pending')],
    ['Sold', count('sold')],
  ];

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Seller Dashboard" />
      <ScrollView contentContainerStyle={s.c}>
        <View style={s.stats}>
          {stats.map(([label, n]) => (
            <View key={label} style={s.stat}>
              <Text style={s.n}>{n}</Text>
              <Text style={s.l}>{label}</Text>
            </View>
          ))}
        </View>

        <Button title="+ Add New Listing" onPress={() => navigation.navigate('AddProduct')} />
           <Button variant="outline" title="Offers Received" onPress={() => navigation.navigate('OffersReceived')} />


        <View style={s.head}>
          <Text style={s.sec}>My Listings</Text>
          <Pressable onPress={() => navigation.navigate('Inventory')}>
            <Text style={s.see}>See All →</Text>
          </Pressable>
        </View>

        {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 20 }} />}
        {!!error && (
          <Pressable onPress={load}>
            <Text style={s.error}>{error}. Tap to try again.</Text>
          </Pressable>
        )}
        {!loading && !error && items.length === 0 && <Text style={s.empty}>No listings yet. Add your first one!</Text>}
        {items.slice(0, 3).map((l) => (
          <ListingRow key={l.id} listing={l} onPress={() => navigation.navigate('Inventory', { tab: l.status })} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, paddingBottom: 40 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stat: { width: '48%', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, alignItems: 'center' },
  n: { fontSize: 24, fontWeight: '800', color: colors.primary },
  l: { fontSize: 12, color: colors.muted, marginTop: 2 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  sec: { fontSize: 16, fontWeight: '800', color: colors.text },
  see: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  error: { color: colors.error, marginTop: 16, textAlign: 'center' },
  empty: { color: colors.muted, marginTop: 20, textAlign: 'center' },
});
