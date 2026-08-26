"use client";

import type {
  FormEvent,
} from "react";

const MAX_TASK_LENGTH = 120;

type Props = {
  task: string;
  dueDate: string;
  dueTime: string;
  today: string;
  adding: boolean;

  setTask:
    (value: string) => void;

  setDueDate:
    (value: string) => void;

  setDueTime:
    (value: string) => void;

  onSubmit:
    (
      event:
        FormEvent<HTMLFormElement>
    ) => void;

  onClose:
    () => void;
};

export default function CreateTaskModal({
  task,
  dueDate,
  dueTime,
  today,
  adding,
  setTask,
  setDueDate,
  setDueTime,
  onSubmit,
  onClose,
}: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onMouseDown={(
        event
      ) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >

      <div className="w-full max-w-xl animate-modal-in rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 shadow-2xl">

        <div className="mb-6 flex items-start justify-between">

          <div>

            <h2 className="text-2xl font-semibold">
              Create task
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Add a task and optionally set a due date.
            </p>

          </div>

          <button
            type="button"
            onClick={
              onClose
            }
            className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            ×
          </button>

        </div>

        <form
          onSubmit={
            onSubmit
          }
        >

          <div className="mb-5">

            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Task
            </label>

            <div className="relative">

              <input
                autoFocus
                value={
                  task
                }
                maxLength={
                  MAX_TASK_LENGTH
                }
                onChange={(
                  event
                ) =>
                  setTask(
                    event.target.value
                  )
                }
                placeholder="What needs to be done?"
                className="h-14 w-full rounded-xl border border-white/10 bg-[#111] px-4 pr-20 outline-none transition placeholder:text-zinc-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />

              <span
                className={`absolute right-4 top-1/2 -translate-y-1/2 text-sm ${
                  task.length >=
                  MAX_TASK_LENGTH -
                    10
                    ? "text-orange-400"
                    : "text-zinc-500"
                }`}
              >
                {task.length}/
                {
                  MAX_TASK_LENGTH
                }
              </span>

            </div>

          </div>

          <div className="mb-7">

            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Due date and time
            </label>

            <div className="grid gap-3 sm:grid-cols-2">

              <div>

                <label className="mb-1 block text-xs text-zinc-500">
                  Date
                </label>

                <input
                  type="date"
                  value={
                    dueDate
                  }
                  min={
                    today
                  }
                  onChange={(
                    event
                  ) =>
                    setDueDate(
                      event.target.value
                    )
                  }
                  className="h-14 w-full rounded-xl border border-white/10 bg-[#111] px-4 text-zinc-300 outline-none transition focus:border-blue-500"
                />

              </div>

              <div>

                <label className="mb-1 block text-xs text-zinc-500">
                  Time
                </label>

                <input
                  type="time"
                  value={
                    dueTime
                  }
                  onChange={(
                    event
                  ) =>
                    setDueTime(
                      event.target.value
                    )
                  }
                  className="h-14 w-full rounded-xl border border-white/10 bg-[#111] px-4 text-zinc-300 outline-none transition focus:border-blue-500"
                />

              </div>

            </div>

          </div>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={
                onClose
              }
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                adding ||
                !task.trim()
              }
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {adding
                ? "Adding..."
                : "Add task"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}