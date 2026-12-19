import React from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { colors } from './colors';
import type { PickedImage } from '../services/sellerService';

export type { PickedImage };

type Props = {
  label: string;
  hint?: string;
  value?: PickedImage | null;
  onChange: (img: PickedImage | null) => void;
  cameraOnly?: boolean; // true = camera only (use for selfie)
  error?: string;
};

export default function ImagePickerField({ label, hint, value, onChange, cameraOnly, error }: Props) {
  const handle = (res: any) => {
    const a = res?.assets?.[0];
    if (a?.uri) {
      onChange({
        uri: a.uri,
        name: a.fileName ?? `photo_${Date.now()}.jpg`,
        type: a.type ?? 'image/jpeg',
      });
    }
  };

  const pick = () => {
    const opts = { mediaType: 'photo' as const, quality: 0.8 as const, maxWidth: 1600, maxHeight: 1600 };
    if (cameraOnly) {
      launchCamera(opts, handle);
      return;
    }
    Alert.alert(label, 'Choose a source', [
      { text: 'Camera', onPress: () => launchCamera(opts, handle) },
      { text: 'Gallery', onPress: () => launchImageLibrary(opts, handle) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={{ marginTop: 14 }}>
      <Pressable onPress={pick} style={[s.box, !!error && { borderColor: colors.error }]}>
        {value ? (
          <Image source={{ uri: value.uri }} style={s.img} />
        ) : (
          <View style={{ alignItems: 'center' }}>
            <Text style={s.icon}>📷</Text>
            <Text style={s.title}>{label}</Text>
            <Text style={s.hint}>{hint ?? 'Tap to add photo'}</Text>
          </View>
        )}
      </Pressable>
      {value && (
        <Pressable onPress={() => onChange(null)}>
          <Text style={s.remove}>Remove photo</Text>
        </Pressable>
      )}
      {!!error && <Text style={s.error}>{error}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  box: {
    height: 130,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C9CFC9',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  icon: { fontSize: 28 },
  title: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 4 },
  hint: { fontSize: 12, color: colors.muted, marginTop: 2 },
  img: { width: '100%', height: '100%', resizeMode: 'cover' },
  remove: { color: colors.error, marginTop: 6, fontSize: 12, fontWeight: '600' },
  error: { color: colors.error, fontSize: 12, marginTop: 4 },
});
