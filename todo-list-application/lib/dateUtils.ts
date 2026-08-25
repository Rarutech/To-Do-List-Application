export function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function getTodayDate() {
  const now = new Date();

  const year = now.getFullYear();

  const month = String(
    now.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    now.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getLocalDateAndTime(
  value: string
) {
  const date = new Date(value);

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  const hours = String(
    date.getHours()
  ).padStart(2, "0");

  const minutes = String(
    date.getMinutes()
  ).padStart(2, "0");

  return {
    date: `${year}-${month}-${day}`,
    time: `${hours}:${minutes}`,
  };
}

export function combineDateAndTime(
  date: string,
  time: string
) {
  if (!date || !time) {
    return null;
  }

  return new Date(
    `${date}T${time}`
  ).toISOString();
}

export function isTodoOverdue(
  completed: boolean,
  dueAt: string | null
) {
  if (completed || !dueAt) {
    return false;
  }

  return (
    new Date(dueAt).getTime() <
    Date.now()
  );
}