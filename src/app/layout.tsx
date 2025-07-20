import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    template: "%s | AgendaJá - Sistema de Agendamentos",
    default: "AgendaJá - Sistema de Agendamentos",
  },
  description: "Sistema completo de agendamentos para seu negócio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        {children} <Toaster closeButton richColors position="bottom-right" />
      </body>
    </html>
  );
}
