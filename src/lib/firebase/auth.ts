import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "./index";

export const loginEmailPassword = async (email: string, password: string) => {
  try {
    const userCredentials = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log(userCredentials.user);
  } catch (error) {
    console.error("Login failed:", error);
  }
};

export const signupEmailPassword = async (email: string, password: string) => {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log(userCredentials.user);
  } catch (error) {
    console.error("Login failed:", error);
  }
};
