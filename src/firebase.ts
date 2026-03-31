import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  OAuthProvider,
  signInWithPopup, 
  onAuthStateChanged, 
  User,
  signInAnonymously,
  signOut
} from 'firebase/auth';
import { getFirestore, doc, getDoc, getDocs, collection, setDoc, updateDoc, deleteDoc, onSnapshot, query, where, getDocFromServer } from 'firebase/firestore';

// Import the Firebase configuration
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider('microsoft.com');

export { 
  signInWithPopup, 
  onAuthStateChanged, 
  signInAnonymously,
  signOut,
  doc, 
  getDoc, 
  getDocs, 
  collection, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  onSnapshot, 
  query, 
  where 
};
export type { User };
