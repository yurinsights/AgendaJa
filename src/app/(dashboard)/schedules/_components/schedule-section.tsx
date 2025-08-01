"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";

import { ScheduleDisplay } from "@/components/data-display/schedule-display";
import { HeadingText } from "@/components/ui/text";
import { OpenModalSchedule } from "./actions/open-modal";
import { Schedule } from "@/types/schedule";
import { Button } from "@/components/ui/button";
import { useSchedules } from "@/hooks/useSchedules";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useConfirmedSchedules } from "@/hooks/useConfirmedSchedules";
import { formatCurrency } from "@/utils/formatCurrency";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusFilterButtons } from "@/components/common/comon-ui/status-filter";
import { ScheduleDisplayContainer } from "@/containers/schedule-display-container";

type StatusType =
  | null
  | "confirmado"
  | "pendente"
  | "cancelado"
  | "nao_compareceu";

export function ScheduleSection() {
  const { user, loading } = useUser();
  const router = useRouter();

  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<StatusType>(null);

  const { schedules, deleteSchedule } = useSchedules();
  const { confirmedSchedules, totalPreco } = useConfirmedSchedules();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

  const handleEdit = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedSchedule(null);
  };

  const handleDeleteFromDisplay = (scheduleId: string): Promise<void> => {
    return new Promise((resolve) => {
      const schedule = schedules.find((a) => a.id === scheduleId);
      if (!schedule) return resolve();

      setSelectedSchedule(schedule);
      setDeleteModalOpen(true);
      resolve();
    });
  };

  const handleDelete = async (scheduleId: string) => {
    try {
      await deleteSchedule(scheduleId);
      setDeleteModalOpen(false);
    } catch (err) {
      console.error("Erro ao excluir schedule:", err);
    }
  };

  const cards = [
    {
      title: "Faturamento total",
      count: formatCurrency(totalPreco),
    },
    {
      title: "Total de agendamentos",
      count: schedules.length,
    },
    {
      title: "Agendamentos Confirmados",
      count: confirmedSchedules.length,
    },
  ];

  const filteredSchedules = filterStatus
    ? schedules.filter((sch) => sch.status === filterStatus)
    : schedules;

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Lista de Agendamentos</HeadingText>
        <Button
          onClick={() => {
            setSelectedSchedule(null);
            setModalOpen(true);
          }}
        >
          Novo Agendamento
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <Card
            key={index}
            className="@container/card shadow-none bg-card-gradient border-l-4 border-l-primary"
          >
            <CardHeader>
              <CardDescription>{card.title}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {card.count}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Dados atualizados em tempo real
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      <StatusFilterButtons
        currentStatus={filterStatus}
        onChange={setFilterStatus}
      />
      <ScheduleDisplayContainer
        schedules={filteredSchedules}
        onDelete={handleDeleteFromDisplay}
        onEdit={handleEdit}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Agendamento</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir esse agendamento? Esta ação é
            irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={() => handleDelete(selectedSchedule!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModalSchedule
        schedule={selectedSchedule}
        open={modalOpen}
        onOpenChange={handleCloseModal}
      />
    </>
  );
}
