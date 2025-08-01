"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useConfirmedSchedules } from "@/hooks/useConfirmedSchedules";
import { useSchedules } from "@/hooks/useSchedules";
import { DashboardSection } from "@/components/sections/dashboard-section";
import { toast } from "sonner";

export function DashboardContainer() {
  const { user, userData, loading: loadingUser } = useUser();
  const router = useRouter();

  const { customerCount } = useCustomers();
  const { employeeCount } = useEmployees();
  const { confirmedSchedules, totalPreco } = useConfirmedSchedules();
  const { schedules } = useSchedules();

  useEffect(() => {
    if (!loadingUser && !user) {
      router.replace("/login");
    }
  }, [user, loadingUser, router]);

  if (loadingUser || !user) return null;

  const hojeStr = new Date().toISOString().split("T")[0];
  const hojeSchedules = schedules.filter((s) => s.data === hojeStr);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
  const id = userData?.id;
  const fullUrl = `${baseUrl}/estabelecimento/${id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      toast.success("URL copiada para a área de transferência.");
    } catch {
      toast.error("Erro ao copiar a URL.");
    }
  };

  return (
    <DashboardSection
      userData={userData}
      customerCount={customerCount}
      employeeCount={employeeCount}
      confirmedSchedules={confirmedSchedules}
      totalPreco={totalPreco}
      hojeSchedules={hojeSchedules}
      fullUrl={fullUrl}
      onCopyUrl={handleCopy}
    />
  );
}
