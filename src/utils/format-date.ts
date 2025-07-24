export function formatDate(data: string) {
  const [ano, mes, dia] = data.split("-");
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(Number(ano), Number(mes) - 1, Number(dia)));
}
