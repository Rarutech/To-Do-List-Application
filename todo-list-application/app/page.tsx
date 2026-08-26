"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  FormEvent,
} from "react";

import type {
  Filter,
  Theme,
  Todo,
} from "@/types/todo";

import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import TodoRow from "@/components/TodoRow";
import CreateTaskModal from "@/components/CreateTaskModal";

import {
  createTodo,
  getTodos,
  removeTodo,
  updateTodo,
} from "@/lib/todoService";

import {
  combineDateAndTime,
  getLocalDateAndTime,
  getTodayDate,
  isTodoOverdue,
} from "@/lib/dateUtils";

import {
  checkTodoReminders,
  getNotificationPermission,
  requestNotifications,
} from "@/lib/notificationService";

const TASKS_PER_PAGE = 6;

export default function Home() {
  const [todos, setTodos] =
    useState<Todo[]>([]);

  const [task, setTask] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");

  const [dueTime, setDueTime] =
    useState("");

  const [filter, setFilter] =
    useState<Filter>("all");

  const [
    currentPage,
    setCurrentPage,
  ] = useState(1);

  const [
    editingId,
    setEditingId,
  ] =
    useState<string | null>(
      null
    );

  const [
    editText,
    setEditText,
  ] =
    useState("");

  const [
    editDueDate,
    setEditDueDate,
  ] =
    useState("");

  const [
    editDueTime,
    setEditDueTime,
  ] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [adding, setAdding] =
    useState(false);

  const [error, setError] =
    useState("");

  const [
    isTaskModalOpen,
    setIsTaskModalOpen,
  ] =
    useState(false);

  const [
    notificationPermission,
    setNotificationPermission,
  ] = useState<
    NotificationPermission |
    "unsupported"
  >("default");

  const [theme, setTheme] =
    useState<Theme>("dark");

  const notifiedRef =
    useRef<Set<string>>(
      new Set()
    );

  // --------------------------------------------------
  // INITIALIZATION
  // --------------------------------------------------

  useEffect(() => {
    loadTasks();

    setNotificationPermission(
      getNotificationPermission()
    );

    const saved =
      localStorage.getItem(
        "taskflow.notified"
      );

    if (saved) {
      try {
        notifiedRef.current =
          new Set(
            JSON.parse(saved)
          );
      } catch {
        notifiedRef.current =
          new Set();
      }
    }

    const savedTheme =
      localStorage.getItem(
        "taskflow.theme"
      );

    if (
      savedTheme ===
        "dark" ||
      savedTheme ===
        "light"
    ) {
      setTheme(savedTheme);

      document.documentElement
        .classList.toggle(
          "light-mode",
          savedTheme ===
            "light"
        );
    }
  }, []);

  // --------------------------------------------------
  // REMINDERS
  // --------------------------------------------------

  useEffect(() => {
    function check() {
      checkTodoReminders(
        todos,
        notifiedRef.current
      );

      localStorage.setItem(
        "taskflow.notified",
        JSON.stringify(
          Array.from(
            notifiedRef.current
          )
        )
      );
    }

    check();

    const interval =
      window.setInterval(
        check,
        30000
      );

    return () =>
      window.clearInterval(
        interval
      );
  }, [todos]);

  // --------------------------------------------------
  // LOAD
  // --------------------------------------------------

  async function loadTasks() {
    try {
      setLoading(true);

      const data =
        await getTodos();

      setTodos(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not load tasks."
      );
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------
  // CREATE
  // --------------------------------------------------

  async function handleAddTask(
    event:
      FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const text =
      task.trim();

    if (!text) return;

    if (
      (dueDate &&
        !dueTime) ||
      (!dueDate &&
        dueTime)
    ) {
      setError(
        "Please select both a due date and time."
      );

      return;
    }

    try {
      setAdding(true);
      setError("");

      const newTodo =
        await createTodo({
          text,

          dueAt:
            combineDateAndTime(
              dueDate,
              dueTime
            ),
        });

      setTodos(
        (current) => [
          newTodo,
          ...current,
        ]
      );

      closeCreateModal();

      setCurrentPage(1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not add task."
      );
    } finally {
      setAdding(false);
    }
  }

  // --------------------------------------------------
  // TOGGLE
  // --------------------------------------------------

  async function handleToggle(
    todo: Todo
  ) {
    try {
      const updated =
        await updateTodo({
          id: todo.id,

          completed:
            !todo.completed,
        });

      setTodos(
        (current) =>
          current.map(
            (item) =>
              item.id ===
              updated.id
                ? updated
                : item
          )
      );
    } catch {
      setError(
        "Could not update task."
      );
    }
  }

  // --------------------------------------------------
  // DELETE
  // --------------------------------------------------

  async function handleDelete(
    id: string
  ) {
    try {
      await removeTodo(id);

      setTodos(
        (current) =>
          current.filter(
            (todo) =>
              todo.id !== id
          )
      );
    } catch {
      setError(
        "Could not delete task."
      );
    }
  }

  // --------------------------------------------------
  // EDIT
  // --------------------------------------------------

  function startEditing(
    todo: Todo
  ) {
    setEditingId(todo.id);
    setEditText(todo.text);

    if (todo.dueAt) {
      const values =
        getLocalDateAndTime(
          todo.dueAt
        );

      setEditDueDate(
        values.date
      );

      setEditDueTime(
        values.time
      );
    } else {
      setEditDueDate("");
      setEditDueTime("");
    }
  }

  function cancelEditing() {
    setEditingId(null);
    setEditText("");
    setEditDueDate("");
    setEditDueTime("");
  }

  async function saveEdit(
    id: string
  ) {
    const text =
      editText.trim();

    if (!text) return;

    if (
      (editDueDate &&
        !editDueTime) ||
      (!editDueDate &&
        editDueTime)
    ) {
      setError(
        "Please select both a due date and time."
      );

      return;
    }

    try {
      const updated =
        await updateTodo({
          id,
          text,

          dueAt:
            combineDateAndTime(
              editDueDate,
              editDueTime
            ),
        });

      setTodos(
        (current) =>
          current.map(
            (todo) =>
              todo.id ===
              updated.id
                ? updated
                : todo
          )
      );

      cancelEditing();
    } catch {
      setError(
        "Could not edit task."
      );
    }
  }

  // --------------------------------------------------
  // CREATE MODAL
  // --------------------------------------------------

  function closeCreateModal() {
    setIsTaskModalOpen(
      false
    );

    setTask("");
    setDueDate("");
    setDueTime("");
    setError("");
  }

  // --------------------------------------------------
  // NOTIFICATIONS
  // --------------------------------------------------

  async function enableNotifications() {
    const permission =
      await requestNotifications();

    setNotificationPermission(
      permission
    );

    if (
      permission ===
      "denied"
    ) {
      alert(
        "Notifications are blocked. Enable them in your browser's site settings."
      );
    }
  }

  // --------------------------------------------------
  // THEME
  // --------------------------------------------------

  function toggleTheme() {
    const nextTheme:
      Theme =
      theme === "dark"
        ? "light"
        : "dark";

    setTheme(nextTheme);

    localStorage.setItem(
      "taskflow.theme",
      nextTheme
    );

    document.documentElement
      .classList.toggle(
        "light-mode",
        nextTheme ===
          "light"
      );
  }

  // --------------------------------------------------
  // FILTER
  // --------------------------------------------------

  function changeFilter(
    nextFilter: Filter
  ) {
    setFilter(nextFilter);
    setCurrentPage(1);
  }

  const filteredTodos =
    todos.filter(
      (todo) => {
        if (
          filter ===
          "active"
        ) {
          return (
            !todo.completed
          );
        }

        if (
          filter ===
          "completed"
        ) {
          return (
            todo.completed
          );
        }

        return true;
      }
    );

  // --------------------------------------------------
  // PAGINATION
  // --------------------------------------------------

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        filteredTodos.length /
          TASKS_PER_PAGE
      )
    );

  useEffect(() => {
    if (
      currentPage >
      totalPages
    ) {
      setCurrentPage(
        totalPages
      );
    }
  }, [
    currentPage,
    totalPages,
  ]);

  const visibleTodos =
    filteredTodos.slice(
      (currentPage - 1) *
        TASKS_PER_PAGE,

      currentPage *
        TASKS_PER_PAGE
    );

  // --------------------------------------------------
  // COUNTS
  // --------------------------------------------------

  const activeCount =
    todos.filter(
      (todo) =>
        !todo.completed
    ).length;

  const completedCount =
    todos.filter(
      (todo) =>
        todo.completed
    ).length;

  const overdueCount =
    todos.filter(
      (todo) =>
        isTodoOverdue(
          todo.completed,
          todo.dueAt
        )
    ).length;

  const today =
    getTodayDate();

  return (
    <main className="min-h-screen bg-[#121212] text-zinc-100">

      <div className="grid min-h-screen md:grid-cols-[300px_1fr]">

        <Sidebar
          filter={filter}
          activeCount={
            activeCount
          }
          completedCount={
            completedCount
          }
          overdueCount={
            overdueCount
          }
          onFilterChange={
            changeFilter
          }
          onCreateTask={() =>
            setIsTaskModalOpen(
              true
            )
          }
        />

        <section className="min-w-0">

          {/* TOP BAR */}

          <header className="flex h-[88px] items-center border-b border-white/5 px-5 sm:px-8 lg:px-12">

            <div className="md:hidden">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-lg">
                  ✓
                </div>

                <span className="text-xl font-semibold">
                  TaskFlow
                </span>

              </div>

            </div>

            <div className="ml-auto flex items-center gap-3">

              {/* THEME */}

              <button
                onClick={
                  toggleTheme
                }
                className="theme-toggle flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-zinc-300 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
              >
                {theme === "dark"
                  ? <SunIcon />
                  : <MoonIcon />}
              </button>

              {/* REMINDERS */}

              {notificationPermission !==
                "granted" &&
                notificationPermission !==
                  "unsupported" && (

                  <button
                    onClick={
                      enableNotifications
                    }
                    className="reminder-button rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                  >
                    Enable reminders
                  </button>

                )}

              {notificationPermission ===
                "granted" && (

                <span className="text-sm text-zinc-500">
                  Reminders enabled
                </span>

              )}

            </div>

          </header>

          {/* CONTENT */}

          <div className="px-5 py-8 sm:px-8 lg:px-12 lg:py-10">

            <div className="mx-auto max-w-[1280px]">

              <div className="mb-8">

                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  My Tasks
                </h2>

                <p className="mt-2 text-zinc-400">
                  Plan, organize and keep track of your work.
                </p>

              </div>

              {/* MOBILE FILTER */}

              <div className="mb-6 flex gap-2 overflow-x-auto md:hidden">

                {(
                  [
                    "all",
                    "active",
                    "completed",
                  ] as Filter[]
                ).map(
                  (item) => (

                    <button
                      key={item}
                      onClick={() =>
                        changeFilter(
                          item
                        )
                      }
                      className={`rounded-full px-4 py-2 text-sm capitalize transition ${
                        filter === item
                          ? "bg-blue-600 text-white"
                          : "bg-[#1c1c1c] text-zinc-400"
                      }`}
                    >
                      {item}
                    </button>

                  )
                )}

              </div>

              {/* STATS */}

              <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                  icon="☷"
                  label="Total"
                  value={
                    todos.length
                  }
                  tone="blue"
                />

                <StatCard
                  icon="○"
                  label="Active"
                  value={
                    activeCount
                  }
                  tone="blue"
                />

                <StatCard
                  icon="✓"
                  label="Completed"
                  value={
                    completedCount
                  }
                  tone="green"
                />

                <StatCard
                  icon="◷"
                  label="Overdue"
                  value={
                    overdueCount
                  }
                  tone="red"
                />

              </div>

              {error && (

                <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>

              )}

              {/* TASKS */}

              <section className="rounded-2xl border border-white/8 bg-[#181818] p-4 shadow-2xl sm:p-5">

                {loading ? (

                  <div className="flex min-h-[320px] items-center justify-center text-zinc-500">
                    Loading tasks...
                  </div>

                ) : visibleTodos.length ===
                  0 ? (

                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">

                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#272932] text-4xl">
                      ✓
                    </div>

                    <h3 className="text-2xl font-semibold">
                      No tasks yet
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      Add your first task to get started.
                    </p>

                    <button
                      onClick={() =>
                        setIsTaskModalOpen(
                          true
                        )
                      }
                      className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-blue-500"
                    >
                      Add task
                    </button>

                  </div>

                ) : (

                  <div className="space-y-3">

                    {visibleTodos.map(
                      (todo) => (

                        <TodoRow
                          key={
                            todo.id
                          }
                          todo={
                            todo
                          }
                          editing={
                            editingId ===
                            todo.id
                          }
                          editText={
                            editText
                          }
                          editDueDate={
                            editDueDate
                          }
                          editDueTime={
                            editDueTime
                          }
                          today={
                            today
                          }
                          setEditText={
                            setEditText
                          }
                          setEditDueDate={
                            setEditDueDate
                          }
                          setEditDueTime={
                            setEditDueTime
                          }
                          onToggle={() =>
                            handleToggle(
                              todo
                            )
                          }
                          onDelete={() =>
                            handleDelete(
                              todo.id
                            )
                          }
                          onEdit={() =>
                            startEditing(
                              todo
                            )
                          }
                          onCancel={
                            cancelEditing
                          }
                          onSave={() =>
                            saveEdit(
                              todo.id
                            )
                          }
                        />

                      )
                    )}

                  </div>

                )}

                {/* PAGINATION */}

                {filteredTodos.length >
                  TASKS_PER_PAGE && (

                  <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-5 sm:flex-row">

                    <p className="text-sm text-zinc-500">
                      Page{" "}
                      {currentPage} of{" "}
                      {totalPages}
                    </p>

                    <div className="flex gap-2">

                      <button
                        disabled={
                          currentPage ===
                          1
                        }
                        onClick={() =>
                          setCurrentPage(
                            (page) =>
                              page - 1
                          )
                        }
                        className="rounded-lg border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5 disabled:opacity-30"
                      >
                        Previous
                      </button>

                      <button
                        disabled={
                          currentPage ===
                          totalPages
                        }
                        onClick={() =>
                          setCurrentPage(
                            (page) =>
                              page + 1
                          )
                        }
                        className="rounded-lg border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5 disabled:opacity-30"
                      >
                        Next
                      </button>

                    </div>

                  </div>

                )}

              </section>

            </div>

          </div>

        </section>

      </div>

      {isTaskModalOpen && (

        <CreateTaskModal
          task={task}
          dueDate={dueDate}
          dueTime={dueTime}
          today={today}
          adding={adding}
          setTask={setTask}
          setDueDate={
            setDueDate
          }
          setDueTime={
            setDueTime
          }
          onSubmit={
            handleAddTask
          }
          onClose={
            closeCreateModal
          }
        />

      )}

    </main>
  );
}

function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle
        cx="12"
        cy="12"
        r="4"
      />

      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}