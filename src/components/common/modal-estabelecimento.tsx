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
import { UserData, useUser } from "@/context/user-context";
import { useEstabelecimentoInfo } from "@/hooks/useEstabelecimentoInfo";
import { useForm } from "react-hook-form";
import { DiasDaSemana, EstabelecimentoInfo } from "@/types/estabelecimento";
import { useEffect } from "react";
import { IMaskInput } from "react-imask";

interface EditEstabelecimentoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function userDataToEstabelecimentoInfo(
  userData: UserData
): EstabelecimentoInfo {
  const dias: Record<DiasDaSemana, boolean> = {
    domingo: false,
    segunda: false,
    terca: false,
    quarta: false,
    quinta: false,
    sexta: false,
    sabado: false,
  };

  Object.entries(userData.business.dias_funcionamento).forEach(
    ([dia, ativo]) => {
      if (dia in dias && ativo) {
        dias[dia as DiasDaSemana] = true;
      }
    }
  );

  return {
    infos: {
      nome: userData.infos.nome,
      email: userData.infos.email,
      email_dono: userData.infos.email_dono ?? "",
      telefone: userData.infos.telefone ?? "",
      telefone_dono: userData.infos.telefone_dono ?? "",
      rua: userData.infos.rua ?? "",
      numero: userData.infos.numero ?? "",
      cidade: userData.infos.cidade ?? "",
      estado: userData.infos.estado ?? "",
    },
    business: {
      horario_inicio: userData.business.horario_inicio,
      horario_fim: userData.business.horario_fim,
      intervalo: userData.business.intervalo,
      dias_funcionamento: dias,
    },
    socialLinks: {
      instagram: userData.socialLinks?.instagram ?? "",
      facebook: userData.socialLinks?.facebook ?? "",
    },
  };
}

export function EditEstabelecimentoModal({
  open,
  onOpenChange,
}: EditEstabelecimentoModalProps) {
  const { userData } = useUser();
  const { updateEstabelecimentoInfo, loading } = useEstabelecimentoInfo();

  const defaultDias: Record<DiasDaSemana, boolean> = {
    domingo: false,
    segunda: false,
    terca: false,
    quarta: false,
    quinta: false,
    sexta: false,
    sabado: false,
  };

  const { register, handleSubmit, reset } = useForm<EstabelecimentoInfo>({
    defaultValues: userData
      ? userDataToEstabelecimentoInfo(userData)
      : {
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
            intervalo: 15,
            dias_funcionamento: {
              domingo: false,
              segunda: false,
              terca: false,
              quarta: false,
              quinta: false,
              sexta: false,
              sabado: false,
            },
          },
          socialLinks: {
            instagram: "",
            facebook: "",
          },
        },
  });

  useEffect(() => {
    if (userData) {
      reset({
        infos: userData.infos,
        business: {
          ...userData.business,
          dias_funcionamento: {
            ...defaultDias,
            ...userData.business.dias_funcionamento,
          },
        },
        socialLinks: {
          instagram: userData.socialLinks?.instagram || "",
          facebook: userData.socialLinks?.facebook || "",
        },
      });
    }
  }, [userData, reset]);

  const onSubmit = async (data: EstabelecimentoInfo) => {
    await updateEstabelecimentoInfo(data);
    onOpenChange(false);
    reset(data);
  };

  const diasDaSemana = [
    "domingo",
    "segunda",
    "terca",
    "quarta",
    "quinta",
    "sexta",
    "sabado",
  ] as const;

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
                unmask={true}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-2">
                <Label>Rua</Label>
                <Input {...register("infos.rua")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Número</Label>
                <Input {...register("infos.numero")} />
              </div>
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

          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold">
              Especificações de Funcionamento
            </legend>
            <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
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

          <div className="grid md:grid-cols-2 gap-3">
            <div className="grid gap-3">
              <Label>Instagram</Label>
              <Input type="url" {...register("socialLinks.instagram")} />
            </div>
            <div className="grid gap-3">
              <Label>Facebook</Label>
              <Input type="url" {...register("socialLinks.facebook")} />
            </div>
          </div>

          <div className="flex flex-col">
            <Label className="text-lg">Dias de Funcionamento</Label>
            <div className="grid grid-cols-2 mt-2 gap-2">
              {diasDaSemana.map((dia) => (
                <label key={dia} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...register(`business.dias_funcionamento.${dia}` as const)}
                  />
                  <span className="capitalize">{dia}</span>
                </label>
              ))}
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
