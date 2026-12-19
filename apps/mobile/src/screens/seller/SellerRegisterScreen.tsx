import React, { useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import TextField from '../../components/TextField';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { registerSeller } from '../../services/sellerService';

export default function SellerRegisterScreen({ navigation }: any) {
  const [type, setType] = useState<'individual' | 'business'>('individual');
  const [f, setF] = useState({ fullName: '', businessName: '', pickupAddress: '', city: 'Pune', pincode: '' });
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (v: string) => setF({ ...f, [k]: v });

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.fullName.trim().length < 3) e.fullName = 'Enter your full name';
    if (type === 'business' && !f.businessName.trim()) e.businessName = 'Enter your business name';
    if (f.pickupAddress.trim().length < 8) e.pickupAddress = 'Enter the full pickup address';
    if (!f.city.trim()) e.city = 'Enter your city';
    if (!/^[1-9][0-9]{5}$/.test(f.pincode)) e.pincode = 'Enter a valid 6-digit PIN code';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    try {
      setLoading(true);
      await registerSeller({
        fullName: f.fullName.trim(),
        sellerType: type,
        businessName: type === 'business' ? f.businessName.trim() : undefined,
        pickupAddress: f.pickupAddress.trim(),
        city: f.city.trim(),
        pincode: f.pincode,
      });
      navigation.navigate('IdentityVerification');
    } catch (e: any) {
      Alert.alert('Could not register', getErrorMessage(e, 'Please try again'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Seller Registration" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c} keyboardShouldPersistTaps="handled">
        <Text style={s.h}>Tell us about yourself</Text>
        <Text style={s.p}>Buyers will see your seller profile next to your listings.</Text>

        <View style={s.tabs}>
          {(['individual', 'business'] as const).map((t) => (
            <Pressable key={t} onPress={() => setType(t)} style={[s.tab, type === t && s.tabOn]} accessibilityRole="button">
              <Text style={[s.tabT, type === t && s.tabTOn]}>{t === 'individual' ? 'Individual' : 'Business'}</Text>
            </Pressable>
          ))}
        </View>

        <TextField label="Full name" placeholder="Enter your full name" value={f.fullName} onChangeText={set('fullName')} error={err.fullName} />
        {type === 'business' && (
          <TextField label="Business name" placeholder="Enter business name" value={f.businessName} onChangeText={set('businessName')} error={err.businessName} />
        )}
        <TextField label="Pickup address" placeholder="Where buyers collect the material" value={f.pickupAddress} onChangeText={set('pickupAddress')} error={err.pickupAddress} multiline />
        <TextField label="City" placeholder="City" value={f.city} onChangeText={set('city')} error={err.city} />
        <TextField
          label="PIN code"
          placeholder="6-digit PIN code"
          value={f.pincode}
          onChangeText={set('pincode')}
          keyboardType="number-pad"
          maxLength={6}
          error={err.pincode}
        />

        <Button title="Continue" onPress={submit} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, flexGrow: 1 },
  h: { fontSize: 20, fontWeight: '800', color: colors.text },
  p: { color: colors.muted, marginTop: 4, marginBottom: 14, fontSize: 13 },
  tabs: { flexDirection: 'row', gap: 10 },
  tab: { flex: 1, height: 44, borderRadius: 10, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: colors.primary },
  tabT: { fontWeight: '700', color: colors.text },
  tabTOn: { color: colors.white },
});
