import { useEffect, useState } from "react";
import { getTodo } from "../services/getTodo";
import type { TodoSelector } from "../selectors/selectTodo.type";
import { selectTodo } from "../selectors/selectTodo";

export const useTodo = (id: number) => {
  const [todo, setTodo] = useState<TodoSelector | null>(null);

  useEffect(() => {
    // errorはapi層で処理するのでここでは考慮しない
    const fetchTodo = async () => {
      const data = await getTodo(id);

      const todo = selectTodo(data);

      setTodo(todo);
    };

    fetchTodo();
  }, [id]);

  return {
    todo,
  };
};
