"use client";

import { useUser } from "@/context/user-context";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogOverlay,
} from "@/components/ui/dialog";

export default function BlockedDialog() {
  const { userData } = useUser();

  const isBlocked = userData?.blocked === true;

  return (
    <Dialog open={isBlocked}>
      <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Acesso Bloqueado</DialogTitle>
          <DialogDescription>
            Sua conta foi temporariamente bloqueada. Entre em contato com o
            suporte para mais informações. Obrigado.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
