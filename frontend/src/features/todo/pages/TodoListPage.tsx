import { useState } from "react";
import { Todos } from "../components/Todos";
import { TodoSearchBar } from "../components/TodoSearchBar";
import { useFilteredTodos } from "../hooks/useFilteredTodos";

export function TodoListPage() {
  const [query, setQuery] = useState("");
  const { filteredTodos, isLoading } = useFilteredTodos(query);

  if (isLoading) {
    return <>...loading</>;
  }

  return (
    <>
      <TodoSearchBar
        query={query}
        onChange={(value: string) => setQuery(value)}
      />
      <Todos todos={filteredTodos} />
    </>
  );
}
