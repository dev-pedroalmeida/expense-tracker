import { Loading } from "@/components/Loading"
import { useGetTransactions } from "./transaction.query"
import { QueryError } from "@/components/QueryError"
import { formatCurrency } from "@/lib/formatCurrency"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import {
  ArrowUpRightIcon,
  BanknoteArrowDownIcon,
  CircleDollarSignIcon,
  PiggyBankIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"

export function TransactionHistory({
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

  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: undefined,
    day: "numeric",
    year: "2-digit",
    month: "short",
  }

  if (isPending) return <Loading />

  if (isError) return <QueryError err={error} />

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
      </CardHeader>
      <ItemGroup>
        {data.map((d) => (
          <Item key={d.id}>
            <ItemMedia variant={"image"} className="bg-lime-100 dark:bg-lime-500/60">
              {d.type == "income" && <BanknoteArrowDownIcon />}
              {d.type == "expense" && <CircleDollarSignIcon />}
              {d.type == "saving" && <PiggyBankIcon />}
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                {d.description || d.category_id || d.type.toUpperCase()}
              </ItemTitle>
              <ItemDescription>
                {typeof d.date === "string"
                  ? new Date(d.date).toLocaleDateString(undefined, dateOptions)
                  : d.date}
                {" | "}
                {formatCurrency(d.amount)}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size={"icon-lg"} variant={"default"}>
                <ArrowUpRightIcon />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </Card>
  )
}
