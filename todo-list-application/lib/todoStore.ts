import type { Todo } from "@/types/todo";

const globalStore = globalThis as typeof globalThis & {
  todos?: Todo[];
};

if (!globalStore.todos) {
  globalStore.todos = [];
}

export const todos = globalStore.todos;