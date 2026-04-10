import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface UserData {
  name: string;
  email: string;
}

interface UserContextType {
  user: UserData | null;
  isLoaded: boolean;
  isAuthenticated: boolean;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  updateName: (name: string) => Promise<void>;
}

const USERS_KEY = '@seniorease/users';
const SESSION_KEY = '@seniorease/session';

const UserContext = createContext<UserContextType | null>(null);

export function useUser(): UserContextType {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within UserProvider');
  }
  return ctx;
}

interface StoredUser {
  name: string;
  email: string;
  password: string;
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const session = await AsyncStorage.getItem(SESSION_KEY);
        if (session) {
          const parsed = JSON.parse(session) as UserData;
          setUser(parsed);
        }
      } catch (e) {
        console.warn('[UserProvider] Erro ao carregar sessão:', e);
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const getUsers = useCallback(async (): Promise<StoredUser[]> => {
    try {
      const data = await AsyncStorage.getItem(USERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    const users = await getUsers();
    const normalizedEmail = email.toLowerCase().trim();

    if (users.some((u) => u.email === normalizedEmail)) {
      return false;
    }

    const newUser: StoredUser = { name: name.trim(), email: normalizedEmail, password };
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

    const userData: UserData = { name: newUser.name, email: newUser.email };
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    setUser(userData);
    return true;
  }, [getUsers]);

  const signIn = useCallback(async (email: string, password: string): Promise<boolean> => {
    const users = await getUsers();
    const normalizedEmail = email.toLowerCase().trim();
    const found = users.find((u) => u.email === normalizedEmail && u.password === password);

    if (!found) return false;

    const userData: UserData = { name: found.name, email: found.email };
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    setUser(userData);
    return true;
  }, [getUsers]);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const updateName = useCallback(async (name: string) => {
    if (!user) return;

    const trimmedName = name.trim();
    const users = await getUsers();
    const idx = users.findIndex((u) => u.email === user.email);
    if (idx !== -1) {
      users[idx].name = trimmedName;
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    const updatedUser: UserData = { ...user, name: trimmedName };
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
    setUser(updatedUser);
  }, [user, getUsers]);

  return (
    <UserContext.Provider value={{
      user,
      isLoaded,
      isAuthenticated: !!user,
      signUp,
      signIn,
      signOut,
      updateName,
    }}>
      {children}
    </UserContext.Provider>
  );
}
