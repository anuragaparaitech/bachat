import React, { useState } from 'react';
import { Alert, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Button from '../../components/Button';
import ScreenHeader from '../../components/ScreenHeader';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import { ListingDraft, createListing } from '../../services/listingService';
import { PickedImage, uploadImage, uploadImages } from '../../services/uploadService';

const MAX = 5;

export default function ImageUploadScreen({ navigation, route }: any) {
  const draft: ListingDraft = route.params.draft;
  const [photos, setPhotos] = useState<PickedImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const addFrom = (res: any) => {
    const items: PickedImage[] = (res?.assets ?? [])
      .filter((a: any) => a.uri)
      .map((a: any) => ({
        uri: a.uri,
        name: a.fileName ?? `photo_${Date.now()}.jpg`,
        type: a.type ?? 'image/jpeg',
      }));
    if (items.length > 0) setPhotos((p) => [...p, ...items].slice(0, MAX));
  };

  const add = () => {
    const opts = { mediaType: 'photo' as const, selectionLimit: MAX - photos.length };
    Alert.alert('Add photos', 'Choose a source', [
      { text: 'Camera', onPress: () => launchCamera(opts, addFrom) },
      { text: 'Gallery', onPress: () => launchImageLibrary(opts, addFrom) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const remove = (i: number) => setPhotos((p) => p.filter((_, idx) => idx !== i));

  const submit = async () => {
    if (photos.length === 0) {
      Alert.alert('Add photos', 'Please add at least one photo.');
      return;
    }
    try {
      setLoading(true);
      // compress + upload each photo
      const urls = await uploadImages(photos, 'listing', (i, n) => setStatus(`Uploading photo ${i} of ${n}…`));
      let invoiceUrl: string | undefined;
      if (draft.invoice) {
        setStatus('Uploading invoice…');
        invoiceUrl = await uploadImage(draft.invoice, 'invoice');
      }
      setStatus('Creating listing…');
      await createListing(draft, urls, invoiceUrl);
      Alert.alert('Listing submitted', 'It will go live after admin approval.', [
        { text: 'OK', onPress: () => navigation.navigate('Inventory', { tab: 'pending' }) },
      ]);
    } catch (e: any) {
      Alert.alert('Could not create listing', getErrorMessage(e, 'Check your connection and try again'));
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Upload Photos" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c}>
        <Text style={s.h}>Add photos of your material</Text>
        <Text style={s.p}>Up to {MAX} photos. The first one is the cover. Photos are compressed automatically.</Text>

        <View style={s.grid}>
          {photos.map((p, i) => (
            <View key={p.uri} style={s.tile}>
              <Image source={{ uri: p.uri }} style={s.img} />
              {i === 0 && <Text style={s.cover}>Cover</Text>}
              <Pressable onPress={() => remove(i)} style={s.x} accessibilityLabel="Remove photo">
                <Text style={s.xT}>✕</Text>
              </Pressable>
            </View>
          ))}
          {photos.length < MAX && (
            <Pressable onPress={add} style={[s.tile, s.add]} accessibilityRole="button">
              <Text style={{ fontSize: 26 }}>📷</Text>
              <Text style={s.addT}>Add photo</Text>
            </Pressable>
          )}
        </View>

        {!!status && <Text style={s.status}>{status}</Text>}
        <Button title="Submit Listing" onPress={submit} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18 },
  h: { fontSize: 20, fontWeight: '800', color: colors.text },
  p: { color: colors.muted, marginTop: 4, marginBottom: 14, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: { width: '31%', aspectRatio: 1, borderRadius: 12, overflow: 'hidden' },
  img: { width: '100%', height: '100%' },
  add: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C9CFC9', backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  addT: { fontSize: 11, color: colors.muted, marginTop: 2 },
  cover: { position: 'absolute', left: 4, bottom: 4, backgroundColor: colors.primary, color: colors.white, fontSize: 10, fontWeight: '700', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  x: { position: 'absolute', top: 4, right: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  xT: { color: colors.white, fontSize: 12, fontWeight: '800' },
  status: { color: colors.muted, textAlign: 'center', marginTop: 14, fontSize: 13 },
});
