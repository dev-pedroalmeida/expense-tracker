import { Loading } from "@/components/Loading"
import { useGetTransactions } from "./transaction.query"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Label, Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { QueryError } from "@/components/QueryError"

export function TransactionGraph() {
  const { isPending, isError, data, error } = useGetTransactions()

  if (isPending) return <Loading />

  if (isError) return <QueryError err={error} />
 
  const chartConfig = {
    amount: {
      label: "Amount",
    },
    income: {
      label: "Income",
      color: "var(--chart-1)",
    },
    expense: {
      label: "Expense",
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig

  const chartData = data.map((d) => ({
    ...d,
    fill: `var(--chart-${d.type == "income" ? "1" : d.type == "expense" ? "2" : "3"})`
  }))

  return (
    <Card className="flex flex-col col-span-2">
      <CardHeader className="items-center pb-0">
        <CardTitle>Your transactions</CardTitle>
        <CardDescription>December 2026</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-96"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey={"amount"}
              nameKey={"type"}
              innerRadius={60}
              strokeWidth={3}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          1000
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Income
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

/* 
const chartData = [
    {
      id: 1,
      type: "income",
      amount: 1000,
      description: null,
      date: "2026-11-17T03:00:00.000Z",
      category_id: 1,
      fill: "var(--chart-1)"
    },
    {
      id: 2,
      type: "expense",
      amount: 200,
      description: "Test",
      date: "2026-10-02T03:00:00.000Z",
      category_id: 2,
      fill: "var(--chart-2)"
    },
  ]
*/
