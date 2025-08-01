"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";

import { CustomerDisplay } from "@/components/data-display/customer-display";
import { HeadingText } from "@/components/ui/text";
import { OpenModal } from "../../../containers/customers/actions/open-modal";
import { Customer } from "@/types/customer";
import { Button } from "../../components/ui/button";
import { useCustomers } from "@/hooks/useCustomers";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function CustomerSection() {
  const { user, loading } = useUser();
  const router = useRouter();

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const { customers, excluirCustomer } = useCustomers();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCustomer(null);
  };

  const handleDeleteFromDisplay = (customerId: string): Promise<void> => {
    return new Promise((resolve) => {
      const customer = customers.find((c) => c.id === customerId);
      if (!customer) return resolve();

      setSelectedCustomer(customer);
      setDeleteModalOpen(true);
      resolve();
    });
  };

  const handleDelete = async (customerId: string) => {
    try {
      await excluirCustomer(customerId);
      setDeleteModalOpen(false);
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Clientes</HeadingText>
        <Button
          onClick={() => {
            setSelectedCustomer(null);
            setModalOpen(true);
          }}
        >
          Novo Cliente
        </Button>
      </div>

      <CustomerDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={handleEdit}
        onDelete={handleDeleteFromDisplay}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Cliente</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir esse cliente? Esta ação é irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => handleDelete(selectedCustomer!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModal
        customer={selectedCustomer}
        open={modalOpen}
        onOpenChange={handleCloseModal}
      />
    </>
  );
}
