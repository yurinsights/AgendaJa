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

export function ScheduleSection() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { schedules, deleteSchedule } = useSchedules();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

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

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Agendamentos</HeadingText>
        <Button
          onClick={() => {
            setSelectedSchedule(null);
            setModalOpen(true);
          }}
        >
          Novo Agendamento
        </Button>
      </div>

      <ScheduleDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={handleEdit}
        onDelete={handleDeleteFromDisplay}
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
