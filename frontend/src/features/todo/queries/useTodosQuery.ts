import { getTodos } from "../services/getTodos";
import { useQuery } from "@tanstack/react-query";

export const useTodosQuery = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  return { data, isLoading, error };
};
