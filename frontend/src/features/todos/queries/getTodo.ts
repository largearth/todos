import type { TodoResponse } from "./getTodo.type";

export const getTodo = async (id: number): Promise<TodoResponse> => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
    );
    const data = await response.json();
    console.log("getTodo data", data);
    return data;
  } catch (error) {
    // TODO: エラー時の型をどうするか要確認。
    return Promise.reject(error);
  }
};
