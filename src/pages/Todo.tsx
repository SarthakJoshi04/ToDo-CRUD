import { useEffect, useState } from "react";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import {
  todoKeys,
  fetchTodos,
  addTodo,
  deleteTodo,
  editTodo,
} from "../api/todoApi";
import type { NewTodo, PartialTodo, Todo } from "../types/todo.model";
import { useAuth } from "../hooks/useAuth";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Todo() {
  const [todoTask, setTodoTask] = useState<string>("");
  const queryClient = useQueryClient();

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userID = user?.id ?? "unauthenticated";

  const {
    data: todos,
    isLoading,
    isError,
    error,
  } = useQuery<Todo[]>({
    queryKey: todoKeys.user(userID),
    queryFn: () => fetchTodos(user!.id),
    enabled: !!user?.id,
    select: (data) => {
      return [...data].reverse();
    }, // 'select' is used to transform the retured data before passing it to frontend
  });

  const addTodoMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: (newTodo) => {
      if(!user?.id) return;
      queryClient.setQueryData(todoKeys.user(user!.id), (oldTodos: Todo[]) => {
        if (Array.isArray(oldTodos)) {
          return [...oldTodos, newTodo];
        }
        return [newTodo];
      }); // Manually update the cache
      // queryClient.invalidateQueries({ queryKey: todoKeys.all }) // Marks the stores cache as stale forcing refetch
      setTodoTask("");
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      if(!user?.id) return;
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });

  const editTodoMutation = useMutation({
    mutationFn: editTodo,
    onSuccess: () => {
      if(!user?.id) return;
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });

  useEffect(() => {
    if (!user?.id) {
      navigate("/login");
    }
  }, [user, navigate]);

  function handleValueChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setTodoTask(e.target.value);
  }

  function handleTodoSubmit(e: React.FormEvent): void {
    e.preventDefault();

    if (!user?.id || todoTask.trim() === "") return;

    const newTodo: NewTodo = {
      userID: user!.id,
      task: todoTask,
      completed: false,
    };

    addTodoMutation.mutate(newTodo);
  }

  function handleTodoDelete(todoId: string): void {
    deleteTodoMutation.mutate(todoId);
  }

  function handleTodoEdit(todo: PartialTodo): void {
    const updatedTodo = {
      id: todo.id,
      completed: !todo.completed,
    };

    editTodoMutation.mutate(updatedTodo);
  }

  if (isLoading) return <p className="text-center text-lg mt-10">Loading...</p>;
  if (isError) return <p className="text-center text-red-600 mt-10">Error: {error.message}</p>
  
  return (
    <>
      <div className="flex flex-row justify-between p-6 mb-6">
        <p className="text-lg font-semibold">Welcome, {user?.username}!</p>
        <LogOut className="w-8 h-8 cursor-pointer" onClick={logout} />
      </div>
      <div className="max-w-2xl mx-auto p-6">
        {/* ADD TODO SECTION */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Add New Todo</h2>

          <form onSubmit={handleTodoSubmit} className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Enter todo..."
              value={todoTask}
              onChange={handleValueChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition"
            >
              Add
            </button>
          </form>
        </div>

        {/* TODO LIST */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">
            Todo List ({todos?.length})
          </h2>

          <ul className="space-y-4">
            {(todos ?? []).map((todo) => (
              <li
                key={todo.id}
                className="flex justify-between items-center border p-4 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg ${
                      todo.completed ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {todo.task}
                  </span>
                </div>

                <div className="flex gap-3">
                  {!todo.completed && (
                    <button
                      onClick={() => handleTodoEdit(todo)}
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-700"
                    >
                      Mark Done
                    </button>
                  )}

                  <button
                    onClick={() => handleTodoDelete(todo.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
