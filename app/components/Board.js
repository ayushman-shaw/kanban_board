"use client";
import { useState } from "react";

export default function Board() {
  const [columns, setColumns] = useState({
    todo: {
      name: "To Do",
      items: [],
    },
    inprogress: {
      name: "In Progress",
      items: [],
    },
    done: {
      name: "Done",
      items: [],
    },
  });

  const [newTask, setNewTask] = useState("");
  const [activeColumn, setActiveColumn] = useState("todo");
  const [draggedItem, setDraggedItem] = useState(null);

  // Add Task
  const addNewTask = () => {
    if (newTask.trim() === "") return;

    setColumns((prev) => ({
      ...prev,
      [activeColumn]: {
        ...prev[activeColumn],
        items: [
          ...prev[activeColumn].items,
          {
            id: Date.now().toString(),
            content: newTask.trim(),
          },
        ],
      },
    }));

    setNewTask("");
  };

  // Delete Task
  const removeTask = (columnId, taskId) => {
    setColumns((prev) => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        items: prev[columnId].items.filter(
          (item) => item.id !== taskId
        ),
      },
    }));
  };

  // Drag Start
  const handleDragStart = (columnId, item) => {
    setDraggedItem({ columnId, item });
  };

  // Allow Drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Drop Task
  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (!draggedItem) return;

    const { columnId: sourceColumnId, item } = draggedItem;
    if (sourceColumnId === columnId) return;

    setColumns((prev) => {
      const sourceItems = prev[sourceColumnId].items.filter(
        (i) => i.id !== item.id
      );

      const targetItems = [...prev[columnId].items, item];

      return {
        ...prev,
        [sourceColumnId]: {
          ...prev[sourceColumnId],
          items: sourceItems,
        },
        [columnId]: {
          ...prev[columnId],
          items: targetItems,
        },
      };
    });

    setDraggedItem(null);
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col items-center py-10 px-4">

      {/* Title */}
      <h1 className="text-4xl font-semibold mb-10 tracking-tight">
        Kanban Board
      </h1>

      {/* Input Section */}
      <div className="flex w-full max-w-xl mb-12 rounded-lg overflow-hidden border border-zinc-700">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 px-4 py-3 bg-zinc-800 outline-none text-sm"
          onKeyDown={(e) => e.key === "Enter" && addNewTask()}
        />

        <select
          value={activeColumn}
          onChange={(e) => setActiveColumn(e.target.value)}
          className="px-3 bg-zinc-800 text-sm border-l border-zinc-700 outline-none"
        >
          {Object.keys(columns).map((columnId) => (
            <option key={columnId} value={columnId}>
              {columns[columnId].name}
            </option>
          ))}
        </select>

        <button
          onClick={addNewTask}
          className="px-5 bg-zinc-700 text-sm font-medium 
                     transition-all duration-200
                     hover:bg-zinc-600 active:scale-95"
        >
          Add
        </button>
      </div>

      {/* Columns */}
      <div className="w-full flex justify-center">
        <div className="flex gap-12 max-w-6xl w-fit overflow-x-auto">
          {Object.keys(columns).map((columnId) => (
            <div
              key={columnId}
              className="w-80 bg-zinc-800 border border-zinc-700 rounded-lg flex flex-col"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, columnId)}
            >

              {/* Header */}
              <div className="flex justify-between items-center px-4 py-3 border-b border-zinc-700 text-sm font-medium">
                <span>{columns[columnId].name}</span>
                <span className="text-xs text-gray-400">
                  {columns[columnId].items.length}
                </span>
              </div>

              {/* Tasks */}
              <div className="p-3 flex flex-col gap-3 min-h-87.5">

                {/* Empty State */}
                {columns[columnId].items.length === 0 && (
                  <p className="text-xs text-gray-500 text-center mt-4">
                    No tasks
                  </p>
                )}

                {columns[columnId].items.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(columnId, item)}
                    className="bg-zinc-700 px-3 py-2 rounded-md text-sm 
                             flex justify-between items-center
                             cursor-grab active:cursor-grabbing
                             transition hover:bg-zinc-600"
                  >
                    <span>{item.content}</span>

                    <button
                      onClick={() => removeTask(columnId, item.id)}
                      className="text-gray-400 hover:text-red-500 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}