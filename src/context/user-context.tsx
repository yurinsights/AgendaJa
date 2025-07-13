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
  id: string;
  plan?: "starter" | "pro" | "premium";
  infos: {
    nome: string;
    email: string;
    avatar?: string;
    telefone?: string;
    endereco?: string;
    cidade?: string;
    estado?: string;
    numero?: string;
    rua?: string;
    email_dono?: string;
    telefone_dono?: string;
  };
  business: {
    horario_inicio: string;
    horario_fim: string;
    dias_funcionamento: string[];
    intervalo: number;
  };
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
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      setLoading(true);
      setUser(firebaseUser);
      setUserData(null);
      setError(null);

      if (firebaseUser) {
        const docRef = doc(db, "estabelecimento", firebaseUser.uid, "config", "specs");
        const unsubscribeDoc = onSnapshot(
          docRef,
          (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              const infos = data.infos || {};
              const business = data.business || {};

              setUserData({ id: firebaseUser.uid, infos, business });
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

        return () => unsubscribeDoc();
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const logout = () => {
    try {
      auth.signOut();
      router.push("/login");
      setUser(null);
      setUserData(null);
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
