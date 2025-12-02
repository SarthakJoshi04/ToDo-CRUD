import type { User } from "./user.model";

export interface Todo {
  id: string;
  userID: User["id"];
  task: string;
  completed: boolean;
}

export interface PartialTodo {
  id: string;
  completed: boolean;
}

// When using JSON server, for POST request he server automatically generates a unique, sequential id for the new resource.
export type NewTodo = Omit<Todo, "id">;
