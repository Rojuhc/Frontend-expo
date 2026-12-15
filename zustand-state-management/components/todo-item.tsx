import React from 'react'
import { Todo } from "@/types/todo";

export default function TodoItem({ todo }: { todo: Todo }) {
  return (
    <div
      className={`flex items-center gap-3 p-3 border rounded-lg ${
        todo.completed 
        ? "bg-gray-50 border-gray-200" 
        : "bg-white border-gray-300"}`}
    >
      {/* Checkbox */}
      <input type="checkbox" className='w-5 h-5 text-blue-600' checked={todo.completed} />
      {/* Todo Text */}
      <div className='flex-1'>
        <span className={`${todo.completed ? "line-through text-gray-500" : "text-gray-800"}`}>
          {todo.text}
        </span>
      </div>
      {/* Actions */}
      <>
        <button className='p-1 text-blue-600 rounded hover:bg-blue-100'>🖋️</button>
        <button className='p-1 text-red-600 rounded hover:bg-red-100'>🗑️</button>
      </>
    </div>
  )
}
