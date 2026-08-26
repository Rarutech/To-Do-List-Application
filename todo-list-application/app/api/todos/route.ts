import { NextResponse } from "next/server";

import { todos } from "@/lib/todoStore";

const MAX_TASK_LENGTH = 120;

export async function GET() {
  return NextResponse.json(
    todos
  );
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const text =
      typeof body.text === "string"
        ? body.text.trim()
        : "";

    if (!text) {
      return NextResponse.json(
        {
          error:
            "Task text is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      text.length >
      MAX_TASK_LENGTH
    ) {
      return NextResponse.json(
        {
          error:
            `Task cannot exceed ${MAX_TASK_LENGTH} characters.`,
        },
        {
          status: 400,
        }
      );
    }

    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt:
        new Date().toISOString(),

      dueAt:
        typeof body.dueAt ===
          "string" &&
        body.dueAt
          ? body.dueAt
          : null,
    };

    todos.unshift(newTodo);

    return NextResponse.json(
      newTodo,
      {
        status: 201,
      }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Invalid request.",
      },
      {
        status: 400,
      }
    );
  }
}

export async function PATCH(
  request: Request
) {
  try {
    const body =
      await request.json();

    const todo =
      todos.find(
        (todo) =>
          todo.id === body.id
      );

    if (!todo) {
      return NextResponse.json(
        {
          error:
            "Todo not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      typeof body.text ===
      "string"
    ) {
      const text =
        body.text.trim();

      if (!text) {
        return NextResponse.json(
          {
            error:
              "Task text cannot be empty.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        text.length >
        MAX_TASK_LENGTH
      ) {
        return NextResponse.json(
          {
            error:
              `Task cannot exceed ${MAX_TASK_LENGTH} characters.`,
          },
          {
            status: 400,
          }
        );
      }

      todo.text = text;
    }

    if (
      typeof body.completed ===
      "boolean"
    ) {
      todo.completed =
        body.completed;
    }

    if (
      "dueAt" in body
    ) {
      todo.dueAt =
        typeof body.dueAt ===
          "string" &&
        body.dueAt
          ? body.dueAt
          : null;
    }

    return NextResponse.json(
      todo
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Invalid request.",
      },
      {
        status: 400,
      }
    );
  }
}

export async function DELETE(
  request: Request
) {
  try {
    const body =
      await request.json();

    const index =
      todos.findIndex(
        (todo) =>
          todo.id === body.id
      );

    if (index === -1) {
      return NextResponse.json(
        {
          error:
            "Todo not found.",
        },
        {
          status: 404,
        }
      );
    }

    todos.splice(index, 1);

    return NextResponse.json({
      message:
        "Todo deleted.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Invalid request.",
      },
      {
        status: 400,
      }
    );
  }
}