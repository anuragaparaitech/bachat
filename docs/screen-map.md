# Application Screen Map (62 Screens)

Maps all screens from the BACHAT blueprint to app directories and release phases so UI/UX and dev teams track exact scope per sprint.

## 1. Buyer Mobile App (`apps/mobile/src/screens/auth` & `buyer`) — 25 Screens

| # | Screen | Phase | Directory |
|---|---|---|---|
| 1 | Splash Screen | MVP | `screens/auth/SplashScreen` |
| 2 | Onboarding | MVP | `screens/auth/OnboardingScreen` |
| 3 | Registration | MVP | `screens/auth/RegisterScreen` |
| 4 | OTP Verification | MVP | `screens/auth/OtpVerificationScreen` |
| 5 | Location Setup | MVP | `screens/auth/LocationSetupScreen` |
| 6 | Home Screen | MVP | `screens/buyer/HomeScreen` |
| 7 | Search Screen | MVP | `screens/buyer/SearchScreen` |
| 8 | Product Categories | MVP | `screens/buyer/CategoriesScreen` |
| 9 | Search Results | MVP | `screens/buyer/SearchResultsScreen` |
| 10 | Product Filters | MVP | `screens/buyer/FiltersModal` |
| 11 | Product Details | MVP | `screens/buyer/ProductDetailsScreen` |
| 12 | Seller Profile | MVP | `screens/buyer/SellerProfileScreen` |
| 13 | Chat Screen | MVP | `screens/buyer/ChatScreen` |
| 14 | Offer Screen | MVP | `screens/buyer/OfferScreen` |
| 15 | Wishlist | MVP | `screens/buyer/WishlistScreen` |
| 16 | Checkout | MVP (Basic Confirm) / Ph2 (Online Pay) | `screens/buyer/CheckoutScreen` |
| 17 | Payment | Phase 2 | `screens/buyer/PaymentScreen` |
| 18 | Order Confirmation | MVP | `screens/buyer/OrderConfirmationScreen` |
| 19 | Order Tracking | Phase 2 | `screens/buyer/OrderTrackingScreen` |
| 20 | My Projects (Shopping Basket) | Phase 2 | `screens/buyer/MyProjectsScreen` |
| 21 | My Orders | MVP | `screens/buyer/MyOrdersScreen` |
| 22 | Notifications | MVP | `screens/buyer/NotificationsScreen` |
| 23 | Customer Support | MVP (Link/Form) | `screens/buyer/SupportScreen` |
| 24 | User Profile | MVP | `screens/buyer/ProfileScreen` |
| 25 | Settings | MVP | `screens/buyer/SettingsScreen` |

## 2. Seller Mobile App (`apps/mobile/src/screens/seller`) — 17 Screens

| # | Screen | Phase | Directory |
|---|---|---|---|
| 1 | Seller Onboarding | MVP | `screens/seller/SellerOnboardingScreen` |
| 2 | Seller Registration | MVP | `screens/seller/SellerRegisterScreen` |
| 3 | Identity Verification (L1) | MVP | `screens/seller/IdentityVerificationScreen` |
| 4 | Business Verification (L2) | MVP / Ph2 | `screens/seller/BusinessVerificationScreen` |
| 5 | Seller Dashboard | MVP | `screens/seller/SellerDashboardScreen` |
| 6 | Add Product | MVP | `screens/seller/AddProductScreen` |
| 7 | Listing Assistant | Phase 2 | `screens/seller/ListingAssistantScreen` |
| 8 | Product Image Upload | MVP | `screens/seller/ImageUploadScreen` |
| 9 | Inventory Management | MVP | `screens/seller/InventoryScreen` |
| 10 | Offers Received | MVP | `screens/seller/OffersReceivedScreen` |
| 11 | Order Management | MVP | `screens/seller/OrderManagementScreen` |
| 12 | Pickup Scheduling | MVP / Ph2 | `screens/seller/PickupScheduleScreen` |
| 13 | Earnings Dashboard | Phase 2 | `screens/seller/EarningsScreen` |
| 14 | Payout History | Phase 2 | `screens/seller/PayoutHistoryScreen` |
| 15 | Reviews | MVP | `screens/seller/ReviewsScreen` |
| 16 | Seller Analytics | Phase 2 | `screens/seller/SellerAnalyticsScreen` |
| 17 | Settings | MVP | `screens/seller/SellerSettingsScreen` |

## 3. Admin Web Dashboard (`apps/admin/src/app/(dashboard)`) — 20 Screens

| # | Screen | Phase | Route |
|---|---|---|---|
| 1 | Login | MVP | `/login` |
| 2 | Main Dashboard | MVP | `/overview` |
| 3 | User Management | MVP | `/users` |
| 4 | Seller Management | MVP | `/sellers` |
| 5 | Verification Management | MVP | `/verifications` |
| 6 | Listing Management | MVP | `/listings` |
| 7 | Category Management | MVP | `/categories` |
| 8 | Inventory Management | MVP | `/inventory` |
| 9 | Order Management | MVP | `/orders` |
| 10 | Payment Management | Phase 2 | `/payments` |
| 11 | Payout Management | Phase 2 | `/payouts` |
| 12 | Refund Management | Phase 2 | `/refunds` |
| 13 | Dispute Management | Phase 2 | `/disputes` |
| 14 | Inspection Management | Phase 2 | `/inspections` |
| 15 | Delivery Management | Phase 2 | `/deliveries` |
| 16 | Subscription Management | Phase 2 | `/subscriptions` |
| 17 | Marketing Management | Phase 2 | `/marketing` |
| 18 | Analytics | Phase 2 / 3 | `/analytics` |
| 19 | Staff Permissions (RBAC) | MVP | `/staff-permissions` |
| 20 | Audit Logs | MVP | `/audit-logs` |
