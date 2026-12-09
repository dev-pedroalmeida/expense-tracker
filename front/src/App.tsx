import { CategoryDropdown } from "./features/categories/CategoryDropdown"
import { TransactionGraph } from "./features/transactions/TransactionGraph"

export function App() {
  return (
    <div className="mx-auto min-h-svh w-8/12 p-6">
      <div className="max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="text-xl font-medium">Expense tracker</h1>
          Categories
          <CategoryDropdown />
          <div>
            Transactions
            <TransactionGraph />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
