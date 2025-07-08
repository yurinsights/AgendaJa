import {
  IconChartBar,
  IconDashboard,
  IconHelp,
  IconSettings,
  IconTag,
  IconTools,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";

export const navigationData = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: IconDashboard,
    },
    {
      title: "Clientes",
      url: "/customers",
      icon: IconUser,
    },
    {
      title: "Funcionários",
      url: "/employees",
      icon: IconUsers,
    },
    {
      title: "Categorias",
      url: "/categories",
      icon: IconTag,
    },
    {
      title: "Serviços",
      url: "/services",
      icon: IconTools,
    },
    {
      title: "Agendamentos",
      url: "#",
      icon: IconChartBar,
    },
  ],

  navSecondary: [
    {
      title: "Configurações",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Ajuda",
      url: "#",
      icon: IconHelp,
    },
  ],
};
