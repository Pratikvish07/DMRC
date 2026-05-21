# TODO — Student LMS Mobile App (Expo + RN + TS)

## Step 1 — Architecture setup
- [ ] Create requested folder structure under `src/` (api, assets, components, constants, hooks, navigation, redux, screens, services, theme, types, utils)
- [ ] Replace template Expo Router layout with Redux Provider + auth/session gate
- [ ] Add Expo Router route groups: `(auth)` and `(student)`

## Step 2 — Redux Toolkit + RTK Query foundation
- [ ] Create `src/redux/store.ts`
- [ ] Create slices: `authSlice`, `moduleSlice`, `progressSlice`, `assessmentSlice`, `attendanceSlice`, `notificationSlice`
- [ ] Create RTK Query base + axios interceptors (`src/api/axiosClient.ts`, `src/redux/services/*`)
- [ ] Add global loading/error handling scaffolding

## Step 3 — Secure authentication module
- [ ] Implement Login screen with RHF + Zod validation
- [ ] Implement Forgot Password / OTP Verification / Reset Password screens (dummy backend)
- [ ] JWT token storage using `expo-secure-store`
- [ ] Auto-login on app start; logout + session timeout

## Step 4 — Premium UI + theming
- [ ] Implement theme system (Blue gradient, glassmorphism, light/dark)
- [ ] Build reusable components (CustomButton, InputField, GradientCard, Loader, Header, ProgressBar, EmptyState, Modal, BottomSheet)
- [ ] NativeWind wiring checks (Tailwind config + usage)

## Step 5 — Student dashboard and core flows
- [ ] Animated Dashboard screen + pull-to-refresh
- [ ] My Modules screen + continue learning / lesson completion
- [ ] My Progress screen + charts
- [ ] Assessments flow (MCQ timer, auto submit, result)
- [ ] Forums, Feedback, Attendance, Certificates, Profile, Notifications (scaffolding)

## Step 6 — Dummy APIs + offline support
- [ ] Create dummy JSON APIs and connect to RTK Query endpoints
- [ ] Offline caching of last known data using AsyncStorage
- [ ] File download/share helpers (dummy)

## Step 7 — Push notifications
- [ ] Expo Notifications integration + scheduled reminders (dummy)

## Done criteria
- [ ] App boots, routes correctly for logged-in vs logged-out state
- [ ] Login works end-to-end (dummy API) + token persists + auto-login
- [ ] Dashboard renders premium UI

