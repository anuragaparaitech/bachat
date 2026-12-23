import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import { colors } from '../../components/colors';

const steps = [
  ['Register', 'Tell us who you are and where the material is.'],
  ['Verify identity', 'Upload your ID and a selfie. We review within 24 hours.'],
  ['List and earn', 'Add your surplus materials and sell to buyers near you.'],
];

export default function SellerOnboardingScreen({ navigation }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Become a Seller" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c}>
        <View style={s.hero}>
          <Text style={s.heroT}>Sell your surplus{'\n'}with BACHAT</Text>
          <Text style={s.heroS}>Turn unused material into money</Text>
        </View>

        <Text style={s.sec}>How it works</Text>
        {steps.map(([title, desc], i) => (
          <View key={title} style={s.card}>
            <View style={s.num}>
              <Text style={s.numT}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.ct}>{title}</Text>
              <Text style={s.cd}>{desc}</Text>
            </View>
          </View>
        ))}

        <Button variant="accent" title="Get Started →" onPress={() => navigation.navigate('SellerRegister')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, flexGrow: 1 },
  hero: { backgroundColor: colors.primaryDark, borderRadius: 14, padding: 20 },
  heroT: { color: colors.white, fontSize: 22, fontWeight: '800', lineHeight: 28 },
  heroS: { color: colors.accent, fontSize: 13, fontWeight: '600', marginTop: 8 },
  sec: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 20, marginBottom: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },
  num: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  numT: { color: colors.white, fontWeight: '800' },
  ct: { fontWeight: '700', color: colors.text, fontSize: 15 },
  cd: { color: colors.muted, marginTop: 2, fontSize: 13 },
});
