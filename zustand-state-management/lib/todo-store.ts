import { Todo } from "@/types/todo";
import { create } from "zustand";

interface TodoStore {
    todos: Todo[],
    addTodo: (text: string) => void
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [
    {
      id: "1",
      text: "Learn Zustand",
      completed: false,
      createdAt: new Date("2026-12-14"),
    },
    {
      id: "2",
      text: "Implement Next app",
      completed: true,
      createdAt: new Date("2026-12-15"),
    },
  ],

  //Create
  addTodo: (text: string) => set((state) => ({
    todos: [
        ...state.todos,
        {
            id: Date.now().toString(),
            text: text.trim(),
            completed: false,
            createdAt: new Date(),
        }
    ]
  }))
}));
