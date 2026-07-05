import { useEffect, useState } from "react";
import { getTodos } from "../queries/getTodos";
import type { TodosSelector } from "../selectors/selectTodos.type";

export const useTodos = () => {
  const [todos, setTodos] = useState<TodosSelector | null>(null);

  const onChange = (newTodos: TodosSelector) => {
    setTodos(newTodos);
  };

  useEffect(() => {
    // errorはapi層で処理するのでここでは考慮しない
    const fetchTodos = async () => {
      const data = await getTodos();

      const todos: TodosSelector = data.map((todo) => ({
        id: todo.id.toString(),
        title: todo.title,
        completed: todo.completed,
      }));

      setTodos(todos);
    };

    fetchTodos();
  }, []);

  return {
    todos,
  };
};
