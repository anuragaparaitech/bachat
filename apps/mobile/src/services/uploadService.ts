import ImageResizer from '@bam.tech/react-native-image-resizer';
import { api } from './api';

export type PickedImage = { uri: string; name: string; type: string };

const MAX_SIDE = 1600; // longest side in pixels
const QUALITY = 80; // JPEG quality, 0 to 100

// 1) Make the photo smaller before upload
export async function compressImage(file: PickedImage): Promise<PickedImage> {
  const out = await ImageResizer.createResizedImage(
    file.uri,
    MAX_SIDE,
    MAX_SIDE,
    'JPEG',
    QUALITY,
    0,
    undefined,
    false,
    { mode: 'contain', onlyScaleDown: true }
  );
  const base = file.name.replace(/\.[^.]+$/, '');
  return { uri: out.uri, name: `${base}.jpg`, type: 'image/jpeg' };
}

type Presign = { uploadUrl: string; fileUrl?: string; fields?: Record<string, string> };

// 2) Ask the backend for a temporary upload link
async function getPresign(file: PickedImage, purpose: string): Promise<Presign> {
  const res = await api.post('/uploads/presign', {
    purpose,
    fileName: file.name,
    contentType: file.type,
  });
  return res.data.data; // CONFIRM field names with the backend teammate
}

// 3a) S3: send the file with PUT
async function sendToS3(p: Presign, file: PickedImage): Promise<string> {
  const blob = await (await fetch(file.uri)).blob();
  const res = await fetch(p.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: blob,
  });
  if (!res.ok) throw new Error('Photo upload failed');
  return p.fileUrl as string;
}

// 3b) Cloudinary: send a signed form with POST
async function sendToCloudinary(p: Presign, file: PickedImage): Promise<string> {
  const form = new FormData();
  Object.entries(p.fields ?? {}).forEach(([k, v]) => form.append(k, v));
  form.append('file', file as any);
  const res = await fetch(p.uploadUrl, { method: 'POST', body: form });
  if (!res.ok) throw new Error('Photo upload failed');
  const json = await res.json();
  return json.secure_url as string;
}

// Compress, then upload. Returns the final address of the photo.
export async function uploadImage(file: PickedImage, purpose: string): Promise<string> {
  const small = await compressImage(file);
  const p = await getPresign(small, purpose);
  return p.fields ? sendToCloudinary(p, small) : sendToS3(p, small);
}

// Upload several photos one by one (safer for phone memory)
export async function uploadImages(
  files: PickedImage[],
  purpose: string,
  onProgress?: (done: number, total: number) => void
): Promise<string[]> {
  const urls: string[] = [];
  for (let i = 0; i < files.length; i++) {
    onProgress?.(i + 1, files.length);
    urls.push(await uploadImage(files[i], purpose));
  }
  return urls;
}
