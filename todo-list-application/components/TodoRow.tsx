"use client";

import type {
  Todo,
} from "@/types/todo";

import {
  formatDate,
  isTodoOverdue,
} from "@/lib/dateUtils";

const MAX_TASK_LENGTH = 120;

type Props = {
  todo: Todo;

  editing:
    boolean;

  editText:
    string;

  editDueDate:
    string;

  editDueTime:
    string;

  today:
    string;

  setEditText:
    (value: string) => void;

  setEditDueDate:
    (value: string) => void;

  setEditDueTime:
    (value: string) => void;

  onToggle:
    () => void;

  onDelete:
    () => void;

  onEdit:
    () => void;

  onCancel:
    () => void;

  onSave:
    () => void;
};

export default function TodoRow({
  todo,
  editing,
  editText,
  editDueDate,
  editDueTime,
  today,
  setEditText,
  setEditDueDate,
  setEditDueTime,
  onToggle,
  onDelete,
  onEdit,
  onCancel,
  onSave,
}: Props) {
  const overdue =
    isTodoOverdue(
      todo.completed,
      todo.dueAt
    );

  return (
    <div className="group task-enter rounded-xl border border-transparent bg-[#111] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/10 hover:bg-[#161616] hover:shadow-xl">

      <div className="flex items-start gap-3">

        <button
          onClick={
            onToggle
          }
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition duration-200 ${
            todo.completed
              ? "border-blue-500 bg-blue-500"
              : "border-zinc-500 hover:scale-110 hover:border-blue-400"
          }`}
        >
          {todo.completed
            ? "✓"
            : ""}
        </button>

        <div className="min-w-0 flex-1">

          {editing ? (

            <div className="space-y-3">

              <input
                value={
                  editText
                }
                maxLength={
                  MAX_TASK_LENGTH
                }
                onChange={(
                  event
                ) =>
                  setEditText(
                    event.target.value
                  )
                }
                className="w-full rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 outline-none focus:border-blue-500"
              />

              <div className="grid gap-3 sm:grid-cols-2">

                <input
                  type="date"
                  value={
                    editDueDate
                  }
                  min={
                    today
                  }
                  onChange={(
                    event
                  ) =>
                    setEditDueDate(
                      event.target.value
                    )
                  }
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-sm"
                />

                <input
                  type="time"
                  value={
                    editDueTime
                  }
                  onChange={(
                    event
                  ) =>
                    setEditDueTime(
                      event.target.value
                    )
                  }
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-sm"
                />

              </div>

            </div>

          ) : (

            <>

              <p
                className={`break-words font-medium ${
                  todo.completed
                    ? "text-zinc-600 line-through"
                    : "text-zinc-100"
                }`}
              >
                {todo.text}
              </p>

              {todo.dueAt && (

                <p
                  className={`mt-2 text-xs ${
                    overdue
                      ? "font-medium text-red-400"
                      : "text-zinc-500"
                  }`}
                >
                  {overdue
                    ? "Overdue · "
                    : "Due · "}

                  {formatDate(
                    todo.dueAt
                  )}
                </p>

              )}

            </>

          )}

        </div>

        <div className="flex shrink-0 items-center gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">

          {editing ? (

            <>

              <button
                onClick={
                  onSave
                }
                className="rounded-lg px-3 py-1.5 text-sm text-green-400 transition hover:bg-green-500/10"
              >
                Save
              </button>

              <button
                onClick={
                  onCancel
                }
                className="rounded-lg px-3 py-1.5 text-sm text-zinc-400 transition hover:bg-white/10"
              >
                Cancel
              </button>

            </>

          ) : (

            <button
              onClick={
                onEdit
              }
              className="rounded-lg px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/10"
            >
              Edit
            </button>

          )}

          <button
            onClick={
              onDelete
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition duration-200 hover:scale-105 hover:bg-red-500/10 hover:text-red-400"
            title="Delete task"
          >
            <TrashIcon />
          </button>

        </div>

      </div>

    </div>
  );
}

function TrashIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </svg>
  );
}