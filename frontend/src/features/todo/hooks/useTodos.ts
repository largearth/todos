import { useTodosQuery } from "../queries/useTodosQuery";
import { selectTodos } from "../selectors/selectTodos";

export const useTodos = () => {
  const { data, isLoading, error } = useTodosQuery();

  const todos = selectTodos(data ?? []);

  return { todos, isLoading, error };
};
