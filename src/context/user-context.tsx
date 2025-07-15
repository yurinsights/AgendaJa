"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebaseconfig";
import { useRouter } from "next/navigation";
import { useAuthToken } from "@/hooks/useAuthToken";

type UserData = {
  id: string;
  plano?: "starter" | "pro" | "premium";
  blocked?: boolean;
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
  useAuthToken();

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      setLoading(true);
      setUser(firebaseUser);
      setUserData(null);
      setError(null);

      const hasAuthToken = document.cookie.includes("auth-token=");

      if (!firebaseUser && !hasAuthToken) {
        router.push("/login");
        router.replace("/login");
        setLoading(false);
        return;
      }

      if (firebaseUser) {
        const configRef = doc(
          db,
          "estabelecimento",
          firebaseUser.uid,
          "config",
          "specs"
        );
        const rootRef = doc(db, "estabelecimento", firebaseUser.uid);

        const unsubscribeConfig = onSnapshot(
          configRef,
          (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              const infos = data.infos || {};
              const business = data.business || {};
              const plano = data.plano || undefined;
              setUserData((prev) => ({
                id: firebaseUser.uid,
                infos,
                business,
                plano,
                blocked: prev?.blocked,
              }));
            } else {
              setError("Dados do estabelecimento não encontrados.");
              setUserData(null);
            }
            setLoading(false);
          },
          (err) => {
            console.error("Erro ao ouvir dados de specs:", err);
            setError("Erro ao ouvir dados do estabelecimento.");
            setUserData(null);
            setLoading(false);
          }
        );

        const unsubscribeRoot = onSnapshot(
          rootRef,
          (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              const blocked = data.blocked ?? false;
              setUserData((prev) => {
                if (!prev) return null;
                return { ...prev, blocked };
              });
              if (blocked) {
                router.push("/blocked");
              }
            }
          },
          (err) => {
            console.error("Erro ao ouvir dados do root:", err);
          }
        );

        return () => {
          unsubscribeConfig();
          unsubscribeRoot();
        };
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [router]);

  const logout = async () => {
    try {
      await auth.signOut();
      await fetch("/api/auth/logout", { method: "POST" });

      document.cookie =
        "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

      setUser(null);
      setUserData(null);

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
