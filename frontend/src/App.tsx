import { Todos } from "./features/todos/components/Todos";
import { useTodos } from "./features/todos/hooks/useTodos";

export default function App() {
  const { todos } = useTodos();

  if (!todos) {
    return null;
  }

  return (
    <>
      <Todos todos={todos} />
    </>
  );
}
