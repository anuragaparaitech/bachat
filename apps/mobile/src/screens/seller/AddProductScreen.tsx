import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Button from '../../components/Button';
import ChipSelect from '../../components/ChipSelect';
import ImagePickerField, { PickedImage } from '../../components/ImagePickerField';
import ScreenHeader from '../../components/ScreenHeader';
import TextField from '../../components/TextField';
import { colors } from '../../components/colors';
import { getErrorMessage } from '../../services/api';
import {
  Category,
  Listing,
  ListingDraft,
  draftToFields,
  getCategories,
  updateListing,
} from '../../services/listingService';

const CONDITIONS = ['new', 'unused', 'used']; // CONFIRM allowed values

export default function AddProductScreen({ navigation, route }: any) {
  // When opened from Inventory > Edit, "listing" is passed in
  const editing: Listing | undefined = route?.params?.listing;

  const [cats, setCats] = useState<Category[]>([]);
  const [catName, setCatName] = useState(editing?.categoryName ?? '');
  const [f, setF] = useState({
    brand: editing?.brand ?? '',
    model: editing?.model ?? '',
    specs: editing?.specs ?? '',
    quantity: editing ? String(editing.quantity) : '',
    unit: editing?.unit ?? '',
    originalPrice: editing?.originalPrice ? String(editing.originalPrice) : '',
    sellingPrice: editing ? String(editing.sellingPrice) : '',
    condition: editing?.condition ?? '',
    batchNumber: editing?.batchNumber ?? '',
    shadeNumber: editing?.shadeNumber ?? '',
  });
  const [pickup, setPickup] = useState(editing?.pickupAvailable ?? true);
  const [delivery, setDelivery] = useState(editing?.deliveryAvailable ?? false);
  const [invoice, setInvoice] = useState<PickedImage | null>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCategories().then(setCats);
  }, []);

  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const cat = cats.find((c) => c.name === catName);
  const units = cat && cat.units.length > 0 ? cat.units : ['piece'];
  const isTile = /tile|floor|marble|granite/i.test(catName);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!catName) e.category = 'Choose a category';
    if (!f.brand.trim()) e.brand = 'Enter the brand';
    if (!(Number(f.quantity) > 0)) e.quantity = 'Enter a valid quantity';
    if (!f.unit) e.unit = 'Choose a unit';
    if (!(Number(f.sellingPrice) > 0)) e.sellingPrice = 'Enter your selling price';
    else if (f.originalPrice && Number(f.originalPrice) < Number(f.sellingPrice)) {
      e.sellingPrice = 'Selling price should be lower than the original price';
    }
    if (!f.condition) e.condition = 'Choose the condition';
    if (isTile && !f.batchNumber.trim()) e.batchNumber = 'Enter the batch number (needed for tiles)';
    if (!pickup && !delivery) e.delivery = 'Choose pickup, delivery or both';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (!validate()) return;
    const draft: ListingDraft = {
      categoryId: cat?.id ?? editing?.categoryId ?? '',
      categoryName: catName,
      ...f,
      brand: f.brand.trim(),
      pickupAvailable: pickup,
      deliveryAvailable: delivery,
      invoice,
    };
    if (editing) {
      try {
        setLoading(true);
        await updateListing(editing.id, draftToFields(draft));
        navigation.goBack();
      } catch (x: any) {
        Alert.alert('Could not save', getErrorMessage(x, 'Please try again'));
      } finally {
        setLoading(false);
      }
      return;
    }
    navigation.navigate('ImageUpload', { draft });
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title={editing ? 'Edit Listing' : 'Add New Listing'} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.c} keyboardShouldPersistTaps="handled">
        <ChipSelect
          label="Category"
          options={cats.map((c) => c.name)}
          value={catName}
          onChange={(v) => {
            setCatName(v);
            setF({ ...f, unit: '' });
          }}
          error={err.category}
        />

        <TextField label="Brand" placeholder="e.g. Kajaria" value={f.brand} onChangeText={set('brand')} error={err.brand} />
        <TextField label="Model" placeholder="Model or product name" value={f.model} onChangeText={set('model')} />
        <TextField label="Specifications" placeholder="Size, thickness, finish…" value={f.specs} onChangeText={set('specs')} multiline />

        <TextField
          label="Quantity"
          placeholder="Enter quantity"
          value={f.quantity}
          onChangeText={set('quantity')}
          keyboardType="decimal-pad"
          error={err.quantity}
        />
        <ChipSelect label="Unit" options={units} value={f.unit} onChange={(v) => setF({ ...f, unit: v })} error={err.unit} />

        <View style={s.row}>
          <View style={{ flex: 1 }}>
            <TextField
              label="Original price (optional)"
              placeholder="₹"
              value={f.originalPrice}
              onChangeText={set('originalPrice')}
              keyboardType="decimal-pad"
            />
          </View>
          <View style={{ flex: 1 }}>
            <TextField
              label="Selling price"
              placeholder="₹"
              value={f.sellingPrice}
              onChangeText={set('sellingPrice')}
              keyboardType="decimal-pad"
              error={err.sellingPrice}
            />
          </View>
        </View>

        <ChipSelect label="Condition" options={CONDITIONS} value={f.condition} onChange={(v) => setF({ ...f, condition: v })} error={err.condition} />

        {isTile && (
          <View style={s.row}>
            <View style={{ flex: 1 }}>
              <TextField label="Batch number" placeholder="Batch" value={f.batchNumber} onChangeText={set('batchNumber')} error={err.batchNumber} />
            </View>
            <View style={{ flex: 1 }}>
              <TextField label="Shade number" placeholder="Shade" value={f.shadeNumber} onChangeText={set('shadeNumber')} />
            </View>
          </View>
        )}

        <View style={s.sw}>
          <Text style={s.swT}>Buyer can pick up</Text>
          <Switch value={pickup} onValueChange={setPickup} trackColor={{ true: colors.primary }} />
        </View>
        <View style={s.sw}>
          <Text style={s.swT}>Delivery available</Text>
          <Switch value={delivery} onValueChange={setDelivery} trackColor={{ true: colors.primary }} />
        </View>
        {!!err.delivery && <Text style={s.err}>{err.delivery}</Text>}

        {!editing && (
          <ImagePickerField label="Upload invoice (optional)" hint="Photo of the purchase invoice" value={invoice} onChange={setInvoice} />
        )}

        <Button title={editing ? 'Save Changes' : 'Next: Add Photos'} onPress={next} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  c: { padding: 18, paddingBottom: 40 },
  row: { flexDirection: 'row', gap: 10 },
  sw: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  swT: { fontSize: 14, fontWeight: '600', color: colors.text },
  err: { color: colors.error, fontSize: 12, marginTop: 4 },
});
