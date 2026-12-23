import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import type { LucideIcon } from "lucide-react"

interface SummaryItemProps {
  title: string
  description: string
  icon: LucideIcon
}

export function SummaryItem({
  title,
  description,
  icon: Icon,
}: SummaryItemProps) {
  return (
    <Item>
      <ItemMedia variant="image" className="bg-lime-100  dark:bg-lime-500/60">
        <Icon />
      </ItemMedia>
      <ItemContent className="flex-row justify-between">
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription className="text-xl font-semibold">
          {description}
        </ItemDescription>
      </ItemContent>
    </Item>
  )
}
