import { api } from './api';
import { uploadImage } from './uploadService';
import type { PickedImage } from './uploadService';

export type { PickedImage };

// POST /sellers/onboard  (field names: confirm with the backend teammate)
export const registerSeller = (data: {
  fullName: string;
  sellerType: 'individual' | 'business';
  businessName?: string;
  pickupAddress: string;
  city: string;
  pincode: string;
}) => api.post('/sellers/onboard', data);

// KYC: upload the photos, then POST /verifications/submit with their addresses
export async function uploadKyc(
  docType: string,
  front: PickedImage,
  selfie: PickedImage,
  back?: PickedImage
) {
  const [frontUrl, selfieUrl, backUrl] = await Promise.all([
    uploadImage(front, 'kyc'),
    uploadImage(selfie, 'kyc'),
    back ? uploadImage(back, 'kyc') : Promise.resolve(undefined),
  ]);
  return api.post('/verifications/submit', { docType, frontUrl, backUrl, selfieUrl });
}
