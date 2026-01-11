import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signOut,
  signInWithEmailAndPassword,
  type User,
  updateProfile,
} from "firebase/auth";

interface Params {
  onError?: (error: string) => void;
  onSuccess?: (user: User) => void;
}

const useAuth = (params: Params = {}) => {
  const { onError, onSuccess } = params;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const createUser = async (email: string, password: string, name: string) => {
    const auth = getAuth();
    try {
      setError("");
      setLoading(true);
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (auth.currentUser) {
        updateProfile(auth.currentUser, { displayName: name });
      }

      setLoading(false);
      if (typeof onSuccess === "function") {
        onSuccess(response.user);
      }
    } catch (error: any) {
      setLoading(false);
      setError(error.message);
      if (typeof onError === "function") {
        onError(error.message);
      }
    }
  };

  const login = async (email: string, password: string) => {
    const auth = getAuth();
    try {
      setLoading(true);
      setError("");
      const response = await signInWithEmailAndPassword(auth, email, password);
      setLoading(false);
      if (typeof onSuccess === "function") {
        onSuccess(response.user);
      }
    } catch (error: any) {
      setError(error.message);
      setLoading(false);
      if (typeof onError === "function") {
        onError(error.message);
      }
    }
  };

  const logout = async () => {
    const auth = getAuth();
    try {
      setLoading(true);
      setError("");
      await signOut(auth);
      setLoading(false);
    } catch (error: any) {
      setError(error.message);
      setLoading(false);
    }
  };

  return { createUser, login, logout, error, loading };
};

export default useAuth;
