import { useGetCategories } from "./category.query"

export function CategoryDropdown() {
  
  const { isPending, isError, data, error} = useGetCategories()

  if(isPending) {
    return <div>Loading...</div>
  }

  if (isError) {
    return <div>Error: {error.message}</div>
  }

  return <ul>
    {data.map((category) => (
      <li key={category.id}>{category.name}</li>
    ))}
  </ul>
}

export default CategoryDropdown
