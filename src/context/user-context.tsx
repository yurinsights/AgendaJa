"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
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
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log("onAuthStateChanged -> firebaseUser:", firebaseUser);
      setLoading(true);
      setUser(firebaseUser);
      setUserData(null);
      setError(null);

      if (firebaseUser) {
        try {
          const docRef = doc(db, "estabelecimento", firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            console.log("Dados Firestore do usuário:", docSnap.data());
            setUserData(docSnap.data() as UserData);
          } else {
            console.warn(
              "Documento não encontrado para uid:",
              firebaseUser.uid
            );
            setError("Dados do estabelecimento não encontrados.");
            setUserData(null);
          }
        } catch (err) {
          console.error("Erro ao buscar dados do estabelecimento:", err);
          setError("Erro ao buscar dados do estabelecimento.");
          setUserData(null);
        }
      } else {
        setUserData(null);
        setError(null);
      }
      setLoading(false);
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
