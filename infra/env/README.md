# Environment Setup Checklist

Keep real credentials in `.env` / `.env.local` only (gitignored). Do not commit keys.

Required service credentials before staging deploy:
- `MONGODB_URI` (Atlas cluster in `ap-south-1` Mumbai)
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`
- `SMS_OTP_API_KEY` (MSG91 / Twilio / Exotel)
- `GOOGLE_MAPS_API_KEY` (Geocoding + Places)
- `CLOUDINARY_URL` or `AWS_S3_BUCKET` + IAM keys
- `FIREBASE_SERVICE_ACCOUNT` (FCM push notifications)
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` (Phase 2 marketplace route setup)
- `SENTRY_DSN`
