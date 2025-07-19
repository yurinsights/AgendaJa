import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface SectionCardsProps {
  customerCount: number;
  employeeCount: number;
  scheduleCount: number;
  totalPreco: string;
}

export function SectionCards({
  customerCount,
  employeeCount,
  scheduleCount,
  totalPreco,
}: SectionCardsProps) {
  const cards = [
    {
      title: "Faturamento total",
      count: totalPreco,
      icon: <IconTrendingDown />,
      badge: null,
    },
    {
      title: "Agendamentos Confirmados",
      count: scheduleCount,
      icon: <IconTrendingUp />,
      badge: null,
    },
    {
      title: "Total de clientes",
      count: customerCount,
      icon: <IconTrendingDown />,
      badge: null,
    },
    {
      title: "Total de funcionários",
      count: employeeCount,
      icon: <IconTrendingUp />,
      badge: null,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((card, index) => (
        <Card
          key={index}
          className="@container/card shadow-none bg-card-gradient"
        >
          <CardHeader>
            <CardDescription>{card.title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {card.count}
            </CardTitle>
            {/* <CardAction>
              <Badge variant="outline">{card.icon} +X%</Badge>
            </CardAction> */}
          </CardHeader>
          {/* <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              Futura Feature {card.icon}
            </div>
            <div className="text-muted-foreground">
              Futura Feature
            </div>
          </CardFooter> */}
        </Card>
      ))}
    </div>
  );
}
