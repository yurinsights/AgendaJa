"use client";

import { TrendingUp } from "lucide-react";
import { Pie, PieChart, Cell } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useSchedules } from "@/hooks/useSchedules"; 
import { useServices } from "@/hooks/useServices"; 

export function ServiceDisplayChart() {
  const { servicoCountMap } = useSchedules();
  const { services } = useServices();

  const cores = [
    "oklch(0.546 0.245 262.881)",
    "oklch(0.379 0.146 265.522)",
    "oklch(0.488 0.243 264.376)",
    "#EF4444",
    "#3B82F6",
    "#8B5CF6",
    "#EC4899",
    "#14B8A6",
    "#F97316",
    "#0EA5E9",
  ];

  const chartData = Object.entries(servicoCountMap).map(
    ([servicoId, count], index) => {
      const servico = services.find((s) => s.id === servicoId);
      return {
        nome: servico?.nome || `Serviço ${servicoId}`,
        total: count,
        fill: cores[index % cores.length],
      };
    }
  );

  return (
    <Card className="flex flex-col bg-card-gradient shadow-none">
      <CardHeader className="items-center pb-0">
        <CardTitle>Serviços Mais Agendados</CardTitle>
        <CardDescription>Baseado nos agendamentos confirmados</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={{}}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="total"
              nameKey="nome"
              cx="50%"
              cy="50%"
              outerRadius={95}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Baseado nos agendamentos confirmados{" "}
          <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-left text-muted-foreground">
          Mostrando os serviços mais agendados
        </div>
      </CardFooter>
    </Card>
  );
}
