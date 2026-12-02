import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, testConnection } from '../firebase/config';
import { handleFirestoreError, OperationType } from '../firebase/errors';
import { INITIAL_SEED_DATA, DEFAULT_TENANT_ID } from '../data/seedData';
import type { AppStoreData, SiteSettings, Lead } from '../types/domain';

interface AdminSessionUser {
  email: string;
  displayName: string;
  role: 'admin';
}

interface PlatformContextValue {
  store: AppStoreData;
  loading: boolean;
  currentPath: string;
  queryParams: URLSearchParams;
  navigate: (to: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  adminToken: string | null;
  adminUser: AdminSessionUser | null;
  firebaseUser: FirebaseUser | null;
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginGoogleAdmin: () => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  refreshAdminStore: () => Promise<void>;
  saveSettings: (next: Partial<SiteSettings>) => Promise<void>;
  saveCollectionItem: <T extends { id?: string }>(collectionName: keyof AppStoreData, item: T) => Promise<T>;
  deleteCollectionItem: (collectionName: keyof AppStoreData, id: string) => Promise<void>;
  submitLead: (payload: Omit<Lead, 'id' | 'tenantId' | 'status' | 'createdAt'>) => Promise<{ ok: boolean; error?: string }>;
  trackEvent: (eventType: 'page_view' | 'property_view' | 'whatsapp_click', targetId: string) => void;
  syncSeedToFirestore: () => Promise<{ synced: number; error?: string }>;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<AppStoreData>(INITIAL_SEED_DATA);
  const [loading, setLoading] = useState(true);
  const [locationHref, setLocationHref] = useState(() => window.location.pathname + window.location.search);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminSessionUser | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  const parsedUrl = new URL(locationHref, window.location.origin);
  const currentPath = parsedUrl.pathname;
  const queryParams = parsedUrl.searchParams;

  const isAdminAuthenticated = Boolean(adminToken || (firebaseUser && firebaseUser.emailVerified));

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://')) {
      return;
    }
    window.history.pushState({}, '', to);
    setLocationHref(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationHref(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Boot: verify Firestore connection + fetch public store
  useEffect(() => {
    let active = true;
    testConnection().catch(() => {});

    async function loadInitialData() {
      try {
        const res = await fetch('/api/public/bootstrap');
        if (res.ok) {
          const data = (await res.json()) as Partial<AppStoreData>;
          if (active) {
            setStore((prev) => ({
              ...prev,
              ...data,
              settings: { ...prev.settings, ...(data.settings || {}) },
            }));
          }
        }
        // Also attempt live Firestore read for published properties so cloud updates reflect automatically
        try {
          const propSnap = await getDocs(
            query(collection(db, 'properties'), where('status', '==', 'published'))
          );
          if (active && !propSnap.empty) {
            const cloudProps = propSnap.docs.map((d) => d.data() as AppStoreData['properties'][number]);
            setStore((prev) => ({ ...prev, properties: cloudProps }));
          }
        } catch {
          // Public Firestore read falls back seamlessly to backend store if collection is not seeded yet
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInitialData();

    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  const refreshAdminStore = useCallback(async () => {
    if (!adminToken) return;
    const res = await fetch('/api/admin/store', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      const data = (await res.json()) as AppStoreData;
      setStore(data);
    }
  }, [adminToken]);

  const loginAdmin = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { token?: string; user?: AdminSessionUser; error?: string };
      if (!res.ok || !json.token || !json.user) {
        return { ok: false, error: json.error || 'Falha na autenticação.' };
      }

      setAdminToken(json.token);
      setAdminUser(json.user);

      // Load full admin store (leads, drafts, auditLogs, analytics)
      const storeRes = await fetch('/api/admin/store', {
        headers: { Authorization: `Bearer ${json.token}` },
      });
      if (storeRes.ok) {
        const fullStore = (await storeRes.json()) as AppStoreData;
        setStore(fullStore);
      }

      // Silently attempt Firebase Email/Password sign-in if enabled in the Firebase project
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch {
        // Server session token remains fully authoritative when Email/Password provider is disabled
      }

      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Erro de conexão.' };
    }
  }, []);

  const loginGoogleAdmin = useCallback(async () => {
    try {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      if (cred.user) {
        setAdminUser({
          email: cred.user.email || 'admin@upseven.com',
          displayName: cred.user.displayName || 'Administrador Google',
          role: 'admin',
        });
        return { ok: true };
      }
      return { ok: false, error: 'Autenticação Google cancelada.' };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Falha no login Google.' };
    }
  }, []);

  const logoutAdmin = useCallback(async () => {
    setAdminToken(null);
    setAdminUser(null);
    try {
      await signOut(auth);
    } catch {
      // Ignore if not signed into Firebase Auth
    }
    const res = await fetch('/api/public/bootstrap');
    if (res.ok) {
      const data = (await res.json()) as Partial<AppStoreData>;
      setStore((prev) => ({
        ...INITIAL_SEED_DATA,
        ...data,
        settings: { ...INITIAL_SEED_DATA.settings, ...(data.settings || {}) },
        leads: [],
        auditLogs: [],
      }));
    }
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const saveSettings = useCallback(
    async (next: Partial<SiteSettings>) => {
      const merged: SiteSettings = {
        ...store.settings,
        ...next,
        tenantId: DEFAULT_TENANT_ID,
        updatedAt: new Date().toISOString(),
      };
      if (adminToken) {
        const res = await fetch('/api/admin/settings', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(merged),
        });
        if (res.ok) {
          const saved = (await res.json()) as SiteSettings;
          setStore((prev) => ({ ...prev, settings: saved }));
        }
      } else {
        setStore((prev) => ({ ...prev, settings: merged }));
      }

      if (auth.currentUser && auth.currentUser.emailVerified) {
        try {
          await setDoc(doc(db, 'settings', 'main'), {
            ...merged,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, 'settings/main');
        }
      }
    },
    [adminToken, store.settings]
  );

  const saveCollectionItem = useCallback(
    async <T extends { id?: string }>(collectionName: keyof AppStoreData, item: T): Promise<T> => {
      let savedItem = { ...item } as T & { id: string };
      if (adminToken) {
        const res = await fetch(`/api/admin/collection/${collectionName}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(item),
        });
        if (!res.ok) {
          const errJson = (await res.json()) as { error?: string };
          throw new Error(errJson.error || 'Erro ao salvar registro.');
        }
        savedItem = (await res.json()) as T & { id: string };
        await refreshAdminStore();
      } else {
        savedItem = {
          ...item,
          id: item.id || `${String(collectionName).slice(0, 4)}-${Date.now()}`,
        } as T & { id: string };
        setStore((prev) => {
          const currentList = (prev[collectionName] as unknown as Array<{ id: string }>) || [];
          const existsIdx = currentList.findIndex((x) => x.id === savedItem.id);
          const nextList =
            existsIdx >= 0
              ? currentList.map((x, i) => (i === existsIdx ? savedItem : x))
              : [savedItem, ...currentList];
          return { ...prev, [collectionName]: nextList };
        });
      }

      // Mirror to Cloud Firestore when Firebase verified session is active
      if (auth.currentUser && auth.currentUser.emailVerified && savedItem.id) {
        const docPath = `${String(collectionName)}/${savedItem.id}`;
        try {
          await setDoc(doc(db, String(collectionName), savedItem.id), {
            ...savedItem,
            tenantId: DEFAULT_TENANT_ID,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, docPath);
        }
      }

      return savedItem;
    },
    [adminToken, refreshAdminStore]
  );

  const deleteCollectionItem = useCallback(
    async (collectionName: keyof AppStoreData, id: string) => {
      if (adminToken) {
        const res = await fetch(`/api/admin/collection/${collectionName}/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.ok) {
          await refreshAdminStore();
        }
      } else {
        setStore((prev) => {
          const currentList = (prev[collectionName] as unknown as Array<{ id: string }>) || [];
          return { ...prev, [collectionName]: currentList.filter((x) => x.id !== id) };
        });
      }

      if (auth.currentUser && auth.currentUser.emailVerified) {
        try {
          await deleteDoc(doc(db, String(collectionName), id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `${String(collectionName)}/${id}`);
        }
      }
    },
    [adminToken, refreshAdminStore]
  );

  const submitLead = useCallback(
    async (payload: Omit<Lead, 'id' | 'tenantId' | 'status' | 'createdAt'>) => {
      try {
        const res = await fetch('/api/public/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = (await res.json()) as { ok?: boolean; id?: string; error?: string };
        if (!res.ok) {
          return { ok: false, error: json.error || 'Não foi possível enviar sua solicitação.' };
        }
        if (adminToken) {
          await refreshAdminStore();
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Erro de rede.' };
      }
    },
    [adminToken, refreshAdminStore]
  );

  const trackEvent = useCallback(
    (eventType: 'page_view' | 'property_view' | 'whatsapp_click', targetId: string) => {
      fetch('/api/public/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType, targetId }),
      }).catch(() => {});
    },
    []
  );

  const syncSeedToFirestore = useCallback(async () => {
    if (!auth.currentUser || !auth.currentUser.emailVerified) {
      return {
        synced: 0,
        error: 'Conecte uma conta Google verificada (jessicaq2204@gmail.com) para sincronizar diretamente com o Firestore.',
      };
    }
    let count = 0;
    try {
      await setDoc(doc(db, 'settings', 'main'), {
        ...store.settings,
        tenantId: DEFAULT_TENANT_ID,
        updatedAt: serverTimestamp(),
      });
      count += 1;

      for (const prop of store.properties) {
        await setDoc(doc(db, 'properties', prop.id), {
          ...prop,
          tenantId: DEFAULT_TENANT_ID,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        count += 1;
      }

      const editorialCollections = [
        'developments',
        'regions',
        'articles',
        'marketReports',
        'videos',
        'instagramPosts',
        'faqs',
        'profiles',
      ] as const;

      for (const colName of editorialCollections) {
        const items = store[colName];
        for (const item of items) {
          await setDoc(doc(db, colName, item.id), {
            ...item,
            tenantId: DEFAULT_TENANT_ID,
            updatedAt: serverTimestamp(),
          });
          count += 1;
        }
      }
      return { synced: count };
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'syncSeedToFirestore');
    }
  }, [store]);

  return (
    <PlatformContext.Provider
      value={{
        store,
        loading,
        currentPath,
        queryParams,
        navigate,
        favorites,
        toggleFavorite,
        adminToken,
        adminUser,
        firebaseUser,
        isAdminAuthenticated,
        loginAdmin,
        loginGoogleAdmin,
        logoutAdmin,
        refreshAdminStore,
        saveSettings,
        saveCollectionItem,
        deleteCollectionItem,
        submitLead,
        trackEvent,
        syncSeedToFirestore,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
