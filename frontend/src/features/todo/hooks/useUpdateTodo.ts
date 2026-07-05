export const updateTodo = async (
  id: string,
  completed: boolean,
): Promise<void> => {
  try {
    await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    });
  } catch (error) {
    console.error("Error updating todo:", error);
    throw error;
  }
};
