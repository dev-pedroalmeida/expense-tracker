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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QueryError } from "@/components/QueryError"
import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formatCurrency } from "@/lib/formatCurrency"

export function TransactionGraph() {
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [month, setMonth] = useState(String(new Date().getMonth() + 1))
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

  const yearList = (function () {
    const currYear = new Date().getFullYear()
    const list = []

    for (let i = 2026; i <= currYear; i++) {
      list.push({ label: String(i), value: String(i) })
    }

    return list
  })()

  const monthList = [
    { label: "January", value: "1" },
    { label: "February", value: "2" },
    { label: "March", value: "3" },
    { label: "April", value: "4" },
    { label: "May", value: "5" },
    { label: "June", value: "6" },
    { label: "July", value: "7" },
    { label: "August", value: "8" },
    { label: "September", value: "9" },
    { label: "October", value: "10" },
    { label: "November", value: "11" },
    { label: "December", value: "12" },
  ]

  return (
    <Card className="col-span-2 flex flex-col">
      <CardHeader className="flex items-center justify-between pb-0">
        <CardTitle>Your transactions</CardTitle>
        <div className="flex items-center gap-2">
          <Select
            items={yearList}
            value={year}
            onValueChange={(value) => setYear(String(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="This year" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {yearList.map((year) => (
                  <SelectItem key={year.value} value={year.value}>
                    {year.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            items={monthList}
            value={month}
            onValueChange={(value) => setMonth(String(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="This month" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger>
              <SelectGroup>
                {monthList.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-96"
        >
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey={"month"} name="amount" tickMargin={10} />
            <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />
            <ChartLegend content={<ChartLegendContent />} itemSorter={null} />
            <Bar dataKey={"income"} fill="var(--chart-1)" />
            <Bar dataKey={"expense"} fill="var(--chart-2)" />
            <Bar dataKey={"saving"} fill="var(--chart-3)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
