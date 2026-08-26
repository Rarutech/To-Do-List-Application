"use client";

import type {
  Filter,
} from "@/types/todo";

type Props = {
  filter: Filter;
  activeCount: number;
  completedCount: number;
  overdueCount: number;

  onFilterChange:
    (filter: Filter) => void;

  onCreateTask:
    () => void;
};

export default function Sidebar({
  filter,
  activeCount,
  completedCount,
  overdueCount,
  onFilterChange,
  onCreateTask,
}: Props) {
  return (
    <aside className="hidden border-r border-white/5 bg-[#151515] md:flex md:flex-col">

      <div className="border-b border-white/5 px-6 py-5">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-xl shadow-lg shadow-blue-600/20">
            ✓
          </div>

          <h1 className="text-2xl font-semibold">
            TaskFlow
          </h1>

        </div>

      </div>

      <div className="flex-1 px-6 py-6">

        <button
          onClick={
            onCreateTask
          }
          className="mb-8 flex items-center gap-3 rounded-2xl bg-[#33343a] px-6 py-4 font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-[#3b3c42]"
        >
          <span className="text-xl">
            +
          </span>

          Create task
        </button>

        <nav className="space-y-2">

          <SidebarButton
            active={
              filter === "all"
            }
            onClick={() =>
              onFilterChange(
                "all"
              )
            }
          >
            ✓ All tasks
          </SidebarButton>

          <SidebarButton
            active={
              filter ===
              "active"
            }
            onClick={() =>
              onFilterChange(
                "active"
              )
            }
          >
            ○ Active
          </SidebarButton>

          <SidebarButton
            active={
              filter ===
              "completed"
            }
            onClick={() =>
              onFilterChange(
                "completed"
              )
            }
          >
            ✓ Completed
          </SidebarButton>

        </nav>

        <div className="mt-10 border-t border-white/10 pt-7">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Overview
          </p>

          <div className="space-y-4 text-sm text-zinc-300">

            <p>
              ○ {activeCount} active
            </p>

            <p>
              ✓ {completedCount} completed
            </p>

            <p
              className={
                overdueCount > 0
                  ? "text-red-400"
                  : ""
              }
            >
              ◷ {overdueCount} overdue
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}

function SidebarButton({
  children,
  active,
  onClick,
}: {
  children:
    React.ReactNode;

  active:
    boolean;

  onClick:
    () => void;
}) {
  return (
    <button
      onClick={
        onClick
      }
      className={`w-full rounded-xl px-4 py-3 text-left text-sm transition duration-200 ${
        active
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
          : "text-zinc-300 hover:bg-white/5 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}