import type { TodosResponse } from "./getTodos.type";

export const getTodos = async (): Promise<TodosResponse> => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);
    const data = await response.json();
    return data;
  } catch (error) {
    // TODO: エラー時の型をどうするか要確認。
    return Promise.reject(error);
  }
};
