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
    defaultValues: userData || {},
  });

  useEffect(() => {
    if (userData) {
      reset(userData);
    }
  }, [userData, reset]);

  const onSubmit = async (data: EstabelecimentoInfo) => {
    await updateEstabelecimentoInfo(data);
    onOpenChange(false);
    reset(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Editar Estabelecimento</DialogTitle>
          <DialogDescription>
            Altere os dados cadastrais do seu negócio abaixo.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label>Nome</Label>
              <Input
                {...register("nome")}
                placeholder="ex: Barbearia do João"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Proprietário</Label>
              <Input
                {...register("nome_proprietario")}
                placeholder="ex: João Silva"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Email</Label>
              <Input type="email" {...register("email")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Endereço</Label>
              <Input {...register("endereco")} placeholder="Rua, número" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Bairro</Label>
              <Input {...register("bairro")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Cidade</Label>
              <Input {...register("cidade")} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Estado</Label>
              <Input {...register("estado")} placeholder="ex: SP" />
            </div>
          </div>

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
