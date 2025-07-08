"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSchedules } from "@/hooks/useSchedules";
import { ScheduleInput, Schedule } from "@/types/schedule";
import { Form } from "./form";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect } from "react";

interface OpenModalScheduleProps {
  schedule?: Schedule | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModalSchedule({
  schedule,
  open,
  onOpenChange,
}: OpenModalScheduleProps) {
  const { addSchedule, updateSchedule, isAdding, isUpdating } = useSchedules();

  const methods = useForm<ScheduleInput>({
    defaultValues: schedule ?? {
      cliente_id: "",
      funcionario_id: "",
      servico_id: "",
      data: "",
      horario: "",
      duracao: 30,
      preco: 0,
      status: "pendente",
    },
  });

  useEffect(() => {
    if (schedule) {
      methods.reset(schedule);
    } else {
      methods.reset({
        cliente_id: "",
        funcionario_id: "",
        servico_id: "",
        data: "",
        horario: "",
        duracao: 30,
        preco: 0,
        status: "pendente",
      });
    }
  }, [schedule, methods]);

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: ScheduleInput) => {
    try {
      if (schedule) {
        await updateSchedule(schedule.id, data);
      } else {
        await addSchedule(data);
      }
      onOpenChange(false);
      reset();
    } catch (err) {
      console.error("Erro ao salvar schedule:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] w-full">
        <DialogHeader>
          <DialogTitle>{schedule ? "Editar" : "Novo"} Agendamento</DialogTitle>
          <DialogDescription>
            Preencha o formulário abaixo para {schedule ? "editar" : "cadastrar"} um agendamento.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <Form loading={isAdding || isUpdating} />
        </FormProvider>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={isAdding || isUpdating}
          >
            {isAdding || isUpdating
              ? "Salvando Informações..."
              : schedule
              ? "Salvar Alterações"
              : "Cadastrar Agendamento"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
