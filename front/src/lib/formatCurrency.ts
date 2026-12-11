export function formatCurrency( amount: number ) {
  const real = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  return real.format(amount / 100)
}
