"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";

import { ServiceDisplay } from "@/components/data-display/service-display";
import { HeadingText } from "@/components/ui/text";
import { OpenModal } from "./actions/open-modal";
import { Service } from "@/types/service";
import { Button } from "../../../../components/ui/button";
import { useServices } from "@/hooks/useServices";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../../../components/ui/dialog";

export function ServiceSection() {
  const { user, loading } = useUser();
  const router = useRouter();

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { services, deleteService } = useServices();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const handleEdit = (service: Service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedService(null);
  };

  const handleDeleteFromDisplay = (serviceId: string): Promise<void> => {
    return new Promise((resolve) => {
      const service = services.find((s) => s.id === serviceId);
      if (!service) return resolve();

      setSelectedService(service);
      setDeleteModalOpen(true);
      resolve();
    });
  };

  const handleDelete = async (serviceId: string) => {
    try {
      await deleteService(serviceId);
      setDeleteModalOpen(false);
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Serviços</HeadingText>
        <Button
          onClick={() => {
            setSelectedService(null);
            setModalOpen(true);
          }}
        >
          Novo Serviço
        </Button>
      </div>

      <ServiceDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={handleEdit}
        onDelete={handleDeleteFromDisplay}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Serviço</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir esse serviço? Esta ação é
            irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={() => handleDelete(selectedService!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModal
        service={selectedService}
        open={modalOpen}
        onOpenChange={handleCloseModal}
      />
    </>
  );
}
