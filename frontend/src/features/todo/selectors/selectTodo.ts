import type { TodoResponse } from "../services/getTodo.type";
import type { TodoSelector } from "./selectTodo.type";

export const selectTodo = (data: TodoResponse): TodoSelector => ({
  id: data.id.toString(),
  title: data.title,
  completed: data.completed,
});
