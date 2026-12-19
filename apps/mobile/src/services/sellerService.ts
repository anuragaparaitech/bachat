import { api } from './api';

export type PickedImage = { uri: string; name: string; type: string };

// POST /sellers/onboard  (field names: confirm with the backend teammate)
export const registerSeller = (data: {
  fullName: string;
  sellerType: 'individual' | 'business';
  businessName?: string;
  pickupAddress: string;
  city: string;
  pincode: string;
}) => api.post('/sellers/onboard', data);

// Upload one photo: 1) ask backend for an upload link, 2) send the file to that link
async function uploadOne(file: PickedImage, purpose: string): Promise<string> {
  const presign = await api.post('/uploads/presign', {
    purpose,
    fileName: file.name,
    contentType: file.type,
  });
  // CONFIRM these two names with the backend teammate
  const { uploadUrl, fileUrl } = presign.data.data;

  const blob = await (await fetch(file.uri)).blob();
  // plain fetch on purpose: cloud storage rejects our login header
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: blob,
  });
  if (!res.ok) throw new Error('Photo upload failed');
  return fileUrl;
}

// KYC: upload the photos, then POST /verifications/submit with their references
export async function uploadKyc(
  docType: string,
  front: PickedImage,
  selfie: PickedImage,
  back?: PickedImage
) {
  const [frontUrl, selfieUrl, backUrl] = await Promise.all([
    uploadOne(front, 'kyc'),
    uploadOne(selfie, 'kyc'),
    back ? uploadOne(back, 'kyc') : Promise.resolve(undefined),
  ]);
  return api.post('/verifications/submit', { docType, frontUrl, backUrl, selfieUrl });
}
