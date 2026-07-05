import { getTodos } from "../services/getTodos";
import { selectTodos } from "../selectors/selectTodos";
import { useQuery } from "@tanstack/react-query";

export const useTodos = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
    select: selectTodos,
  });

  return { data, isLoading, error };
};
