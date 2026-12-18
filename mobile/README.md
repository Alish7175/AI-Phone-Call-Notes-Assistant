# Saar — mobile app

React Native (Expo) front end for Saar, the AI phone call notes assistant. The screens are built from the Flowstep design file (19 screens, dark "Quiet Violet" theme).

## Run it

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone, or press `a` for an Android emulator or `w` for the browser.

## Stack

- Expo + expo-router (file-based routes in `app/`)
- NativeWind (Tailwind classes on React Native components); theme colours in `tailwind.config.js` and `lib/theme.ts`
- lucide-react-native icons

## Layout

| Path | Screens |
| --- | --- |
| `app/index.tsx`, `sign-in.tsx`, `connect.tsx` | Onboarding: Welcome, Sign in, Connect your phone |
| `app/live-call.tsx`, `live-transcript.tsx` | Full-screen live call and transcript |
| `app/(tabs)/home/` | Home, Answering rules, New rule |
| `app/(tabs)/calls/` | Calls inbox, Call details |
| `app/(tabs)/contacts/` | Contacts, Add contact, Contact profile |
| `app/(tabs)/settings/` | Settings, Forwarding, Phone setup, Plan & billing, Privacy, Help |
| `components/ui.tsx` | Shared UI kit (Button, Card, Switch, Select, Row, …) |
| `lib/data.ts` | Demo data — replace with API calls once the backend exists |

The live-call screens open from **Call details → Preview live call** until real telephony is wired up.
