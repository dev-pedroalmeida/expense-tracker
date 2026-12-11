import { CategoryDropdown } from "./features/categories/CategoryDropdown"
import { TransactionGraph } from "./features/transactions/TransactionGraph"
import { TransactionHistory } from "./features/transactions/TransactionHistory"

export function App() {
  return (
    <div className="bg-neutral-50">
      <div className="mx-auto min-h-svh w-8/12 p-6">
        <div className="min-w-0 flex-col gap-4 text-sm leading-loose">
          <div>
            <h1 className="text-xl font-medium">Expense tracker</h1>
            Categories
            <CategoryDropdown />
            <div className="grid w-full grid-cols-3 gap-8">
              <TransactionGraph />
              <TransactionHistory />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
