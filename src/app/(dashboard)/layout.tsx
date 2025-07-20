import type { Metadata } from "next";
import "../globals.css";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/common/app-sidebar";
import { SiteHeader } from "@/components/common/site-header";
import { ThemeProvider } from "@/context/theme-provider";
import { UserProvider } from "@/context/user-context";
import { Toaster } from "sonner";
import BlockedDialog from "@/components/common/blocked-modal";

export const metadata: Metadata = {
  title: {
    template: '%s | AgendaJá - Administrador',
    default: 'AgendaJá - Sistema de Agendamentos',
  },
  description: "Sistema completo de agendamentos para seu negócio",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <UserProvider>
        <BlockedDialog /> 
        <SidebarProvider
          defaultOpen
          style={
            {
              "--sidebar-width": "calc(var(--spacing) * 70)",
              "--header-height": "calc(var(--spacing) * 12)",
            } as React.CSSProperties
          }
        >
          <AppSidebar variant="inset" />
          <SidebarInset>
            <SiteHeader />
            {children}
            <Toaster closeButton richColors position="bottom-right"  />
          </SidebarInset>
        </SidebarProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
