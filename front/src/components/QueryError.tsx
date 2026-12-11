export function QueryError({ err }: { err: Error | null }) {
  return (
    <div className="bg-red-100 p-8 text-red-500">
      {err ? err.message : "Error"}
    </div>
  )
}
