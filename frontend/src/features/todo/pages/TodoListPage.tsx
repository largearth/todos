import { useMemo, useState } from "react";
import { Todos } from "../components/Todos";
import { TodoSearchBar } from "../components/TodoSearchBar";
import { useTodos } from "../hooks/useTodos";

export function TodoListPage() {
  const [query, setQuery] = useState("");
  const { data, isLoading } = useTodos();

  const filteredTodos = useMemo(() => {
    if (query.trim.length === 0) return data;
    return data.filter((d) => d.title.indexOf(query) !== -1);
  }, [data, query]);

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
