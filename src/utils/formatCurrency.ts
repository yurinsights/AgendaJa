export function formatCurrency(preco?: number) {
  return typeof preco === "number"
    ? preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "—";
}