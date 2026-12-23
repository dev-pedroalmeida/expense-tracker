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

  if (isPending) return <Loading />

  if (isError) return <QueryError err={error} />

  return (
    <div>
      <h1 className="mb-4 text-base font-medium tracking-tight">
        Transaction History
      </h1>
      <ItemGroup>
        {data.map((d) => (
          <Item key={d.id} variant={"outline"} className="bg-white">
            <ItemMedia variant={"image"}>
              {d.type == "income" && <BanknoteArrowDownIcon />}
              {d.type == "expense" && <CircleDollarSignIcon />}
              {d.type == "saving" && <PiggyBankIcon />}
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                {d.description || d.category_id || d.type.toUpperCase()}
              </ItemTitle>
              <ItemDescription>{formatCurrency(d.amount)}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size={"icon-lg"} variant={"default"}>
                <ArrowUpRightIcon />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
