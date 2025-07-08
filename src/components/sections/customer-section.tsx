"use client";

import { useState } from "react";
import { CustomerTable } from "@/components/data-display/customer-table";
import { HeadingText } from "@/components/ui/text";
import { OpenModal } from "./customer-actions/open-modal";
import { Customer } from "@/types/customer";
import { Button } from "../ui/button";
import { useCustomers } from "@/hooks/useCustomers";
export function CustomerSection() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { excluirCustomer } = useCustomers();

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCustomer(null);
  };

  const handleDelete = async (customerId: string) => {
    try {
      await excluirCustomer(customerId);
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Clientes</HeadingText>
        <Button onClick={() => { setSelectedCustomer(null); setModalOpen(true); }}>
          Novo Cliente
        </Button>
      </div>

      <CustomerTable 
        paginated={true} 
        itemsPerPage={20} 
        onEdit={handleEdit} 
        
      />

      <OpenModal 
        customer={selectedCustomer} 
        open={modalOpen} 
        onOpenChange={handleCloseModal} 
      />
    </>
  );
}
