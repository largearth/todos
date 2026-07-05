import type { TodoSelector } from "../selectors/selectTodo.type";

type Props = TodoSelector & {
  // onChecked: () => void;
};

export function Todo({
  id,
  title,
  completed,
  // onChecked
}: Props) {
  return (
    <li>
      <input id={id} type="checkbox" checked={completed} />
      <span>{title}</span>
    </li>
  );
}
