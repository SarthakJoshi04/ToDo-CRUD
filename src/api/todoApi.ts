import axios from "axios";
import type { NewTodo, PartialTodo, Todo } from "../types/todo.model";

const API_URL = "http://localhost:3000/todos";

export const todoKeys = {
  all: ["todos"] as const,
  user: (userId: string) => [...todoKeys.all, "user", userId] as const,
};

export async function fetchTodos(userId: string): Promise<Todo[]> {
  const res = await axios.get<Todo[]>(`${API_URL}?userID=${userId}`);
  return res.data;
}

export async function addTodo(newTodo: NewTodo): Promise<Todo> {
  const res = await axios.post<Todo>(API_URL, newTodo);
  return res.data;
}

export async function deleteTodo(todoId: string): Promise<void> {
  const deleteUrl = `${API_URL}/${todoId}`;
  await axios.delete<void>(deleteUrl);
}

export async function editTodo(updatedTodo: PartialTodo): Promise<Todo> {
  const updateUrl = `${API_URL}/${updatedTodo.id}`;
  const res = await axios.patch<Todo>(updateUrl, updatedTodo);
  return res.data;
}
