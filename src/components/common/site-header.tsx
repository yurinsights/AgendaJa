"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "../ui/theme-toggle";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { EditEstabelecimentoModal } from "./modal-estabelecimento";
import { useState } from "react";
import { Button } from "../ui/button";
import { Settings } from "lucide-react";

const namedRoutes: Record<string, string> = {
  "/": "Dashboard",
  "/customers": "Clientes",
  "/employees": "Funcionários",
  "/schedules": "Agendamentos",
  "/services": "Serviços",
  "/settings": "Configurações",
  "/categories": "Categorias",
};
export function SiteHeader() {
  const pathname = usePathname();

  const title = namedRoutes[pathname] || "Página não encontrada";

  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
        <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <Link href="/" className="md:hidden flex items-center gap-1 flex-row">
            <Image src="/IconeLogo.png" alt="Logo" width={25} height={30} />
            <span className="text-[14px] text-[#00AEEF] font-semibold">
              AgendAí
            </span>
          </Link>
          <Separator
            orientation="vertical"
            className="md:hidden mx-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="text-[14px] font-medium">{title}</h1>

          <div className="ml-auto flex flex-row items-center gap-2">
            <Button
              variant="default"
              size="icon"
              onClick={() => setOpenModal(true)}
            >
              <Settings />
            </Button>
            <ModeToggle />
          </div>
        </div>
      </header>
      <EditEstabelecimentoModal open={openModal} onOpenChange={setOpenModal} />
    </>
  );
}
