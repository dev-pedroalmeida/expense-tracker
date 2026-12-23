import { useState } from "react"
import { Header } from "./components/Header"
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select"
import { TransactionGraph } from "./features/transactions/TransactionGraph"
import { TransactionHistory } from "./features/transactions/TransactionHistory"

export function App() {
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [month, setMonth] = useState(String(new Date().getMonth() + 1))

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
    <div className="bg-neutral-50">
      <div className="mx-auto min-h-svh w-10/12 p-6">
        <div className="min-w-0 flex-col gap-4 text-sm leading-loose">
          <Header />
          <div>
            <div className="grid w-full grid-cols-3 gap-8">
              <Card className="col-span-2 flex flex-col">
                <CardHeader className="flex items-center justify-between pb-0">
                  <CardTitle className="font-semibold">Your transactions</CardTitle>
                  <div className="flex items-center gap-2">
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
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex gap-4">
                  <TransactionGraph year={year} month={month} />
                </CardContent>
              </Card>

              <TransactionHistory year={year} month={month} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
