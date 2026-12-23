import { useState } from "react"
import { Header } from "./components/Header"
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card"
import { TransactionGraph } from "./features/transactions/TransactionGraph"
import { TransactionHistory } from "./features/transactions/TransactionHistory"
import { MonthYearPicker } from "./features/transactions/MonthYearPicker"

export function App() {
  const [year, setYear] = useState(String(new Date().getFullYear()))
  const [month, setMonth] = useState(String(new Date().getMonth() + 1))

  return (
    <div className="">
      <div className="mx-auto min-h-svh w-10/12 p-6">
        <div className="min-w-0 flex-col gap-4 text-sm leading-loose">
          <Header />
          <div>
            <div className="grid w-full grid-cols-3 gap-8">
              <Card className="col-span-2 flex flex-col">
                <CardHeader className="flex items-center justify-between pb-0">
                  <CardTitle className="font-semibold">
                    Your transactions
                  </CardTitle>
                  <MonthYearPicker
                    month={month}
                    setMonth={setMonth}
                    year={year}
                    setYear={setYear}
                  />
                </CardHeader>
                <CardContent className="flex flex-1 gap-4">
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
