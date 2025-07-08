"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser } from "@/context/user-context";
import { useEstabelecimentoInfo } from "@/hooks/useEstabelecimentoInfo";
import { useForm } from "react-hook-form";
import { EstabelecimentoInfo } from "@/types/estabelecimento";
import { useEffect } from "react";
import { Separator } from "../ui/separator";
import { IMaskInput } from "react-imask";

interface EditEstabelecimentoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditEstabelecimentoModal({
  open,
  onOpenChange,
}: EditEstabelecimentoModalProps) {
  const { userData } = useUser();
  const { updateEstabelecimentoInfo, loading } = useEstabelecimentoInfo();

  const { register, handleSubmit, reset } = useForm<EstabelecimentoInfo>({
    defaultValues: userData || {
      infos: {
        nome: "",
        email: "",
        email_dono: "",
        telefone: "",
        telefone_dono: "",
        rua: "",
        numero: "",
        cidade: "",
        estado: "",
      },
      business: {
        horario_inicio: "",
        horario_fim: "",
        dias_funcionamento: [],
        intervalo: 15,
      },
    },
  });

  useEffect(() => {
    if (userData) reset(userData);
  }, [userData, reset]);

  const onSubmit = async (data: EstabelecimentoInfo) => {
    await updateEstabelecimentoInfo(data);
    onOpenChange(false);
    reset(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Estabelecimento</DialogTitle>
          <DialogDescription>
            Atualize os dados do seu estabelecimento e funcionamento.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label>Nome</Label>
              <Input
                {...register("infos.nome")}
                placeholder="Nome da barbearia"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Email</Label>
              <Input type="email" {...register("infos.email")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Telefone</Label>
              <IMaskInput
                {...register("infos.telefone")}
                mask="(00) 00000-0000"
                className="input"
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Telefone do Dono</Label>
              <IMaskInput
                {...register("infos.telefone_dono")}
                mask="(00) 00000-0000"
                className="input"
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Email do Dono</Label>
              <Input type="email" {...register("infos.email_dono")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Rua</Label>
              <Input {...register("infos.rua")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Número</Label>
              <Input {...register("infos.numero")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Cidade</Label>
              <Input {...register("infos.cidade")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Estado</Label>
              <Input {...register("infos.estado")} placeholder="ex: SP" />
            </div>
          </div>

          <Separator />

          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold">
              Especificações de Funcionamento
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Horário Início</Label>
                <Input type="time" {...register("business.horario_inicio")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Horário Fim</Label>
                <Input type="time" {...register("business.horario_fim")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Intervalo (min)</Label>
                <Input
                  type="number"
                  {...register("business.intervalo", { valueAsNumber: true })}
                />
              </div>
            </div>
          </fieldset>

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
