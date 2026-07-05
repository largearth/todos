import { useMemo } from "react";
import { useTodos } from "./useTodos";

export const useFilteredTodos = (query: string) => {
  const { todos, isLoading } = useTodos();

  const filteredTodos = useMemo(() => {
    if (query.trim().length === 0) return todos;
    return todos.filter((t) => t.title.indexOf(query) !== -1);
  }, [todos, query]);

  return { filteredTodos, isLoading };
};
