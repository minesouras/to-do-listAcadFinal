import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const env = ((globalThis as any).process?.env ?? {}) as Record<string, string | undefined>;

const firebaseConfig = {
  apiKey: env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseConfigurado = Object.values(firebaseConfig).every(Boolean);

const app = firebaseConfigurado
  ? getApps()[0] ?? initializeApp(firebaseConfig as any)
  : null;

export const db = app ? getFirestore(app) : null;
