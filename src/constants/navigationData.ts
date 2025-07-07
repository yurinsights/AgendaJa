import {
  IconChartBar,
  IconDashboard,
  IconHelp,
  IconSettings,
  IconUser,
  IconUsers,
} from "@tabler/icons-react"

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
      title: "Agendamentos",
      url: "#",
      icon: IconChartBar,
    },
    {
      title: "Funcionários",
      url: "#",
      icon: IconUsers,
    },
  ],

  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "#",
      icon: IconHelp,
    },
  ],
 
}