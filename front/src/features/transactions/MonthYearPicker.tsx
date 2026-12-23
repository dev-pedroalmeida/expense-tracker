import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDownIcon } from "lucide-react"
import { useState } from "react"

interface MonthYearPickerProps {
  month: string
  setMonth: (month: string) => void
  year: string
  setYear: (year: string) => void
}

export function MonthYearPicker({ month, setMonth, year, setYear }: MonthYearPickerProps) {
  const [open, setOpen] = useState(false)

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

  const yearList = (function () {
    const currYear = new Date().getFullYear()
    const list = []

    for (let i = 2026; i <= currYear; i++) {
      list.push({ label: String(i), value: String(i) })
    }

    return list
  })()

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button variant={"outline"}>
            {monthList.find((a) => a.value == month)?.label} 2026
            <ChevronDownIcon />
          </Button>
        }
      />

      <PopoverContent>
        <Select
          items={yearList}
          value={year}
          onValueChange={(value) => setYear(String(value))}
        >
          <SelectTrigger className="text-center mx-auto">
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

        <div className="grid grid-cols-3 gap-2">
          {monthList.map((m) => (
            <Button
              key={m.value}
              variant={month == m.value ? "default" : "ghost"}
              onClick={() => {
                setMonth(String(m.value))
                setOpen(false)
              }}
            >
              {m.label}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
