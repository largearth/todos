import { memo } from "react";
import type { TodosSelector } from "../selectors/selectTodos.type";
import { Todo } from "./Todo";

type Props = {
  todos: TodosSelector;
};

export const Todos = memo(function Todos({ todos }: Props) {
  if (!todos || todos.length === 0) {
    return <span>todosがありません</span>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          id={todo.id}
          title={todo.title}
          completed={todo.completed}
        />
      ))}
    </ul>
  );
});
