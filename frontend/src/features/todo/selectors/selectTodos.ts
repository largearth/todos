import type { TodosResponse } from "../services/getTodos.type";
import { selectTodo } from "./selectTodo";
import type { TodosSelector } from "./selectTodos.type";

export const selectTodos = (data: TodosResponse): TodosSelector => {
  return data.map(selectTodo);
};
