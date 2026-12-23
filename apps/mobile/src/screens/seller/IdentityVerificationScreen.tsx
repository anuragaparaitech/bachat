import React, { useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import ImagePickerField, { PickedImage } from '../../components/ImagePickerField';
import ScreenHeader from '../../components/ScreenHeader';
import StatusBadge from '../../components/StatusBadge';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { uploadKyc } from '../../services/sellerService';

// Confirm the exact document type values with the backend teammate
const DOCS = ['Aadhaar card', 'PAN card', 'Driving licence'];

export default function IdentityVerificationScreen({ navigation }: any) {
  const [doc, setDoc] = useState(DOCS[0]);
  const [front, setFront] = useState<PickedImage | null>(null);
  const [back, setBack] = useState<PickedImage | null>(null);
  const [selfie, setSelfie] = useState<PickedImage | null>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = async () => {
    const e: Record<string, string> = {};
    if (!front) e.front = 'Add a clear photo of the front';
    if (!selfie) e.selfie = 'Take a selfie';
    setErr(e);
    if (Object.keys(e).length > 0) return;

    try {
      setLoading(true);
      await uploadKyc(doc, front!, selfie!, back ?? undefined);
      setSubmitted(true);
    } catch (x: any) {
      Alert.alert('Upload failed', getErrorMessage(x, 'Check your connection and try again'));
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.done}>
          <View style={s.check}>
            <Text style={s.checkT}>✓</Text>
          </View>
          <Text style={s.doneH}>Documents Submitted</Text>
          <Text style={s.doneP}>We will review them within 24 hours and notify you.</Text>
          <StatusBadge status="pending" />
          <View style={{ width: '100%' }}>
            {/* Change 'popToTop' to navigate('SellerDashboard') when that screen exists */}
            <Button title="Done" onPress={() => navigation.popToTop()} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Identity Verification" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c}>
        <Text style={s.h}>Verify your identity</Text>
        <Text style={s.p}>Choose a document and add clear photos. They are used only for verification.</Text>

        <View style={s.chips}>
          {DOCS.map((d) => (
            <Pressable key={d} onPress={() => setDoc(d)} style={[s.chip, doc === d && s.chipOn]} accessibilityRole="button">
              <Text style={[s.chipT, doc === d && s.chipTOn]}>{d}</Text>
            </Pressable>
          ))}
        </View>

        <ImagePickerField label="Upload document front" hint="Clear photo, all corners visible" value={front} onChange={setFront} error={err.front} />
        <ImagePickerField label="Upload document back" hint="Optional" value={back} onChange={setBack} />
        <ImagePickerField label="Take a selfie" hint="Face clearly visible" value={selfie} onChange={setSelfie} cameraOnly error={err.selfie} />

        <Button title="Submit for Verification" onPress={submit} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, flexGrow: 1 },
  h: { fontSize: 20, fontWeight: '800', color: colors.text },
  p: { color: colors.muted, marginTop: 4, marginBottom: 14, fontSize: 13 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface },
  chipOn: { backgroundColor: colors.primary },
  chipT: { fontWeight: '600', color: colors.text, fontSize: 13 },
  chipTOn: { color: colors.white },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  check: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
  checkT: { color: colors.white, fontSize: 52, fontWeight: '800' },
  doneH: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 8 },
  doneP: { color: colors.muted, textAlign: 'center' },
});
