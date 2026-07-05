import { memo } from "react";
import type { TodoSelector } from "../selectors/selectTodo.type";

type Props = TodoSelector & {
  // onChecked: () => void;
};

export const Todo = memo(function Todo({
  id,
  title,
  completed,
  // onChecked
}: Props) {
  return (
    <li>
      <input id={id} type="checkbox" checked={completed} onChange={() => {}} />
      <span>{title}</span>
    </li>
  );
});
