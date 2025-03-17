import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  getAuth
} from 'firebase/auth';
import { doc, getFirestore, setDoc } from 'firebase/firestore';
import { app } from '.';

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
const db = getFirestore(app);

export const loginEmailPassword = async (email: string, password: string) => {
  try {
    const userCredentials = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    console.log(userCredentials.user);
  } catch (error) {
    console.error('Login failed:', error);
  }
};

export const signupEmailPassword = async (email: string, password: string) => {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredentials.user;

    // Adding user to Firestore Database
    const userDocRef = doc(db, 'users', user.uid);
    await setDoc(userDocRef, {
      favoriteNotes: [],
      role: '' // Empty role by default
    });

    console.log(userCredentials.user);
  } catch (error) {
    console.error('Signup failed:', error);
  }
};

// Optional global listener if needed in other places
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log('User signed in:', user.email);
  } else {
    console.log('User is signed out');
  }
});

export { onAuthStateChanged, auth };
