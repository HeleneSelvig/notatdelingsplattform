import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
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
  } catch (error) {
    console.error('Login failed:', error);
  }
};

export const signupEmailPassword = async (
  email: string,
  username: string,
  password: string,
) => {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    console.log(userCredentials.user);

    // Adding user to Firestore Database
    const userDocRef = doc(db, 'users', userCredentials.user.uid);
    await setDoc(userDocRef, {
      favoriteNotes: [],
      favoriteSubjects: [],
      username: username,
      role: '', // Empty role by default
    });
  } catch (error) {
    console.error('Signup failed:', error);
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Logout failed:', error);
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
