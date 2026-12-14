"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { StyleEntry } from "../data/styles";
import { firebaseAuth, firebaseConfigured, firebaseDb } from "../lib/firebase";
import { draftRecord, publishedToStyle, type PublishedDraft } from "../lib/publish";

type GalleryUser = { uid: string; email: string };

type AuthValue = {
  ready: boolean;
  configured: boolean;
  user: GalleryUser | null;
  authOpen: boolean;
  setAuthOpen: (open: boolean) => void;
  signIn: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  favorites: Set<string>;
  toggleFavorite: (styleId: string) => Promise<void>;
  published: StyleEntry[];
  publishedReady: boolean;
  publish: (draft: PublishedDraft) => Promise<void>;
  removeDesign: (styleId: string) => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

function authMessage(error: unknown) {
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  if (code.includes("invalid-email")) return "That email doesn't look right.";
  if (code.includes("email-already-in-use")) return "That email already has an account. Sign in instead.";
  if (code.includes("wrong-password") || code.includes("invalid-credential")) return "Email or password doesn't match.";
  if (code.includes("weak-password")) return "Use at least 6 characters.";
  if (code.includes("too-many-requests")) return "Too many tries. Wait a moment.";
  if (code.includes("operation-not-allowed") || code.includes("configuration-not-found")) {
    return "Email sign-in isn't turned on for this project yet.";
  }
  if (error instanceof Error && error.message) return error.message;
  return "Couldn't sign in.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = firebaseConfigured();
  const [ready, setReady] = useState(!configured);
  const [user, setUser] = useState<GalleryUser | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [published, setPublished] = useState<StyleEntry[]>([]);
  const [publishedReady, setPublishedReady] = useState(!configured);

  useEffect(() => {
    if (!configured) return;
    return onAuthStateChanged(firebaseAuth(), (next: User | null) => {
      setUser(next?.email ? { uid: next.uid, email: next.email } : null);
      setReady(true);
    });
  }, [configured]);

  useEffect(() => {
    if (!configured) return;
    return onSnapshot(
      collection(firebaseDb(), "designs"),
      (snap) => {
        const styles = snap.docs
          .map((item) => publishedToStyle(item.id, item.data() as Record<string, unknown>))
          .filter((style): style is StyleEntry => style !== null)
          .sort((a, b) => a.name.localeCompare(b.name));
        setPublished(styles);
        setPublishedReady(true);
      },
      () => setPublishedReady(true),
    );
  }, [configured]);

  useEffect(() => {
    if (!configured || !user) {
      setFavorites(new Set());
      return;
    }
    return onSnapshot(collection(firebaseDb(), "users", user.uid, "favorites"), (snap) => {
      setFavorites(new Set(snap.docs.map((item) => item.id)));
    });
  }, [configured, user]);

  const value = useMemo<AuthValue>(
    () => ({
      ready,
      configured,
      user,
      authOpen,
      setAuthOpen,
      async signIn(email, password) {
        try {
          await signInWithEmailAndPassword(firebaseAuth(), email.trim(), password);
          setAuthOpen(false);
        } catch (error) {
          throw new Error(authMessage(error));
        }
      },
      async register(email, password) {
        try {
          await createUserWithEmailAndPassword(firebaseAuth(), email.trim(), password);
          setAuthOpen(false);
        } catch (error) {
          throw new Error(authMessage(error));
        }
      },
      async signOut() {
        await firebaseSignOut(firebaseAuth());
      },
      favorites,
      async toggleFavorite(styleId) {
        if (!user) throw new Error("Sign in to save a design.");
        const ref = doc(firebaseDb(), "users", user.uid, "favorites", styleId);
        if (favorites.has(styleId)) await deleteDoc(ref);
        else await setDoc(ref, { createdAt: serverTimestamp() });
      },
      published,
      publishedReady,
      async publish(draft) {
        if (!user) throw new Error("Sign in to publish a design.");
        const record = draftRecord(draft, user.uid);
        await addDoc(collection(firebaseDb(), "designs"), { ...record, createdAt: serverTimestamp() });
      },
      async removeDesign(styleId) {
        if (!user) throw new Error("Sign in to remove a design.");
        await deleteDoc(doc(firebaseDb(), "designs", styleId));
      },
    }),
    [authOpen, configured, favorites, published, publishedReady, ready, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("Auth is missing.");
  return value;
}
