import type { Todo } from "@/types/todo";

type CreateTodoData = {
  text: string;
  dueAt: string | null;
};

type UpdateTodoData = {
  id: string;
  text?: string;
  completed?: boolean;
  dueAt?: string | null;
};

async function parseError(
  response: Response
) {
  try {
    const data = await response.json();

    return (
      data.error ||
      "Something went wrong."
    );
  } catch {
    return "Something went wrong.";
  }
}

export async function getTodos(): Promise<Todo[]> {
  const response =
    await fetch("/api/todos");

  if (!response.ok) {
    throw new Error(
      await parseError(response)
    );
  }

  return response.json();
}

export async function createTodo(
  data: CreateTodoData
): Promise<Todo> {
  const response =
    await fetch("/api/todos", {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(data),
    });

  if (!response.ok) {
    throw new Error(
      await parseError(response)
    );
  }

  return response.json();
}

export async function updateTodo(
  data: UpdateTodoData
): Promise<Todo> {
  const response =
    await fetch("/api/todos", {
      method: "PATCH",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(data),
    });

  if (!response.ok) {
    throw new Error(
      await parseError(response)
    );
  }

  return response.json();
}

export async function removeTodo(
  id: string
) {
  const response =
    await fetch("/api/todos", {
      method: "DELETE",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        id,
      }),
    });

  if (!response.ok) {
    throw new Error(
      await parseError(response)
    );
  }
}