import type { TodoResponse } from "../queries/getTodo.type";
import type { TodoSelector } from "./selectTodo.type";

export const selectTodo = (data: TodoResponse): TodoSelector => ({
  id: data.id.toString(),
  title: data.title,
  completed: data.completed,
});
