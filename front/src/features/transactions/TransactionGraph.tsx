import { Loading } from "@/components/Loading"
import { useGetTransactions } from "./transaction.query"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { QueryError } from "@/components/QueryError"
import { formatCurrency } from "@/lib/formatCurrency"
import { BanknoteArrowDownIcon, CircleDollarSignIcon, PiggyBankIcon } from "lucide-react"
import { SummaryItem } from "./SummaryItem"

export function TransactionGraph({
  year,
  month,
}: {
  year: string
  month: string
}) {
  const { isPending, isError, data, error } = useGetTransactions({
    year,
    month,
  })

  if (isPending) return <Loading />

  if (isError) return <QueryError err={error} />

  const chartConfig = {
    amount: {
      label: "Amount",
    },
    income: {
      label: "Income",
    },
    expense: {
      label: "Expenses",
    },
    saving: {
      label: "Savings",
    },
  } satisfies ChartConfig

  const total = data.reduce(
    (acc, curr) => {
      acc[curr.type] += Number(curr.amount)
      return acc
    },
    {
      income: 0,
      expense: 0,
      saving: 0,
    }
  )

  const chartData = [
    {
      month: "December",
      income: total.income,
      expense: total.expense,
      saving: total.saving,
      incomeFormatted: formatCurrency(total.income),
      expenseFormatted: formatCurrency(total.expense),
      savingFormatted: formatCurrency(total.saving),
    },
  ]

  return (
    <>
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-88 flex-1"
      >
        <BarChart data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey={"month"} name="amount" tickMargin={10} />
          <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} itemSorter={null} />
          <Bar dataKey={"income"} fill="var(--chart-1)" />
          <Bar dataKey={"expense"} fill="var(--chart-3)" />
          <Bar dataKey={"saving"} fill="var(--chart-5)" />
        </BarChart>
      </ChartContainer>

      <div className="flex w-72 flex-col gap-2 h-fit">
        <h2 className="font-semibold">This month summary</h2>
        <SummaryItem 
          title={"Income"}
          description={chartData[0].incomeFormatted}
          icon={BanknoteArrowDownIcon}
        />
        <SummaryItem 
          title={"Expenses"}
          description={chartData[0].expenseFormatted}
          icon={CircleDollarSignIcon}
        />
        <SummaryItem 
          title={"Savings"}
          description={chartData[0].savingFormatted}
          icon={PiggyBankIcon}
        />
      </div>
    </>
  )
}
