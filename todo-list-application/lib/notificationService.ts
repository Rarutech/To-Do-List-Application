import type { Todo } from "@/types/todo";

export function getNotificationPermission():
  | NotificationPermission
  | "unsupported" {

  if (
    typeof window === "undefined" ||
    !("Notification" in window)
  ) {
    return "unsupported";
  }

  return Notification.permission;
}

export async function requestNotifications():
  Promise<
    NotificationPermission |
    "unsupported"
  > {

  if (
    typeof window === "undefined" ||
    !("Notification" in window)
  ) {
    return "unsupported";
  }

  if (
    Notification.permission ===
    "granted"
  ) {
    return "granted";
  }

  if (
    Notification.permission ===
    "denied"
  ) {
    return "denied";
  }

  return Notification.requestPermission();
}

export function checkTodoReminders(
  todos: Todo[],
  notified: Set<string>
) {
  if (
    typeof window === "undefined" ||
    !("Notification" in window)
  ) {
    return;
  }

  if (
    Notification.permission !==
    "granted"
  ) {
    return;
  }

  const now = Date.now();

  todos.forEach((todo) => {
    if (
      todo.completed ||
      !todo.dueAt
    ) {
      return;
    }

    const dueTime =
      new Date(
        todo.dueAt
      ).getTime();

    const key =
      `${todo.id}:${todo.dueAt}`;

    if (
      dueTime <= now &&
      !notified.has(key)
    ) {
      new Notification(
        "Task due",
        {
          body: todo.text,
        }
      );

      notified.add(key);
    }
  });
}