import CategoryDropdown from "./features/categories/CategoryDropdown"

export function App() {
  return (
    <div className="mx-auto flex min-h-svh w-8/12 p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="text-xl font-medium">Expense tracker</h1>
          Categories
          <CategoryDropdown />
        </div>
      </div>
    </div>
  )
}

export default App
