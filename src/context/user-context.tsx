"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebaseconfig";
import { useRouter } from "next/navigation";

type UserData = {
  nome: string;
  email: string;
  telefone?: string;
  avatar?: string;
  endereco?: string;
};

type UserContextType = {
  user: FirebaseUser | null;
  userData: UserData | null;
  loading: boolean;
  error: string | null;
  logout: () => void;
};

const UserContext = createContext<UserContextType>({
  user: null,
  userData: null,
  loading: true,
  error: null,
  logout: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setLoading(true);
      setUser(firebaseUser);
      setUserData(null);
      setError(null);

      if (firebaseUser) {
        const docRef = doc(db, "estabelecimento", firebaseUser.uid);
        const unsubscribeDoc = onSnapshot(
          docRef,
          (docSnap) => {
            if (docSnap.exists()) {
              setUserData(docSnap.data() as UserData);
            } else {
              setError("Dados do estabelecimento não encontrados.");
              setUserData(null);
            }
            setLoading(false);
          },
          (err) => {
            console.error("Erro ao ouvir dados do estabelecimento:", err);
            setError("Erro ao ouvir dados do estabelecimento.");
            setUserData(null);
            setLoading(false);
          }
        );

        return () => {
          unsubscribeDoc();
          unsubscribe();
        };
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = () => {
    try {
      auth.signOut();
      router.push("/login");
    } catch (err) {
      console.error("Erro ao deslogar:", err);
    }
  };

  return (
    <UserContext.Provider value={{ user, userData, loading, error, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
