export type TodoResponse = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type TodoRequest = {
  id: string;
};
