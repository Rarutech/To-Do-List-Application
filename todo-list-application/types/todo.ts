export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  dueAt: string | null;
};

export type Filter = "all" | "active" | "completed";

export type Theme = "dark" | "light";