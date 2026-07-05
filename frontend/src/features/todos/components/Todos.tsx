import type { TodosSelector } from "../selectors/selectTodos.type";
import { Todo } from "./Todo";

type Props = {
  todos: TodosSelector;
};

export function Todos({ todos }: Props) {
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
}
