"use client";

import { useState, useMemo } from "react";
import { useSchedules } from "@/hooks/useSchedules";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useServices } from "@/hooks/useServices";
import { Schedule } from "@/types/schedule";
import { ScheduleDisplay } from "@/components/data-display/schedule-display";

interface Props {
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
  paginated?: boolean;
  itemsPerPage?: number;
  hideActions?: boolean;
  schedules?: Schedule[];
}

export function ScheduleDisplayContainer(props: Props) {
  const {
    onEdit,
    onDelete,
    schedules: initialSchedules,
    paginated,
    itemsPerPage,
    hideActions,
  } = props;

  const { schedules: hookSchedules, loading } = useSchedules();
  const { customers } = useCustomers();
  const { employees } = useEmployees();
  const { services } = useServices();

  const [customerDialogOpen, setCustomerDialogOpen] = useState(false);
  const [currentCustomerId, setCurrentCustomerId] = useState<string | null>(
    null
  );

  const openCustomerDialog = (id: string) => {
    setCurrentCustomerId(id);
    setCustomerDialogOpen(true);
  };

  const currentCustomer = useMemo(() => {
    return customers.find((c) => c.id === currentCustomerId) ?? null;
  }, [currentCustomerId, customers]);

  const now = new Date();
  const schedules = initialSchedules ?? hookSchedules;

  const sortByProximity = (a: Schedule, b: Schedule) => {
    const dateA = new Date(`${a.data}T${a.horario}`);
    const dateB = new Date(`${b.data}T${b.horario}`);
    const diffA = dateA.getTime() - now.getTime();
    const diffB = dateB.getTime() - now.getTime();

    if (diffA >= 0 && diffB >= 0) return diffA - diffB;
    if (diffA >= 0 && diffB < 0) return -1;
    if (diffA < 0 && diffB >= 0) return 1;
    return diffB - diffA;
  };

  const sortedSchedules = useMemo(() => {
    return schedules.slice().sort(sortByProximity);
  }, [schedules]);

  if (loading) return <p>Carregando agendamentos…</p>;

  return (
    <ScheduleDisplay
      schedules={sortedSchedules}
      customers={customers}
      employees={employees}
      services={services}
      onEdit={onEdit}
      onDelete={onDelete}
      paginated={paginated}
      itemsPerPage={itemsPerPage}
      hideActions={hideActions}
      customerDialogOpen={customerDialogOpen}
      setCustomerDialogOpen={setCustomerDialogOpen}
      currentCustomer={currentCustomer}
      openCustomerDialog={openCustomerDialog}
    />
  );
}
