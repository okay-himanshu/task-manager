import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateTask, deleteTask } from "../features/task/taskSlice";

export default function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const statusColors = {
    todo: "bg-yellow-100 text-yellow-800",
    inprogress: "bg-blue-100 text-blue-800",
    done: "bg-green-100 text-green-800",
  };

  const handleConfirmDelete = () => {
    dispatch(deleteTask(task._id));
    setShowModal(false);
  };

  return (
    <>
      <div className="border rounded-lg p-4 shadow-sm bg-white flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg text-gray-800">{task.title}</h3>
          <p className="text-gray-600">{task.description}</p>
          <span
            className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded ${
              statusColors[task.status] || "bg-gray-100 text-gray-800"
            }`}
          >
            {task.status}
          </span>
        </div>

        <div className="flex gap-2">
          {task.status !== "done" && (
            <button
              onClick={() =>
                dispatch(
                  updateTask({ id: task._id, updates: { status: "done" } })
                )
              }
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition"
            >
              Done
            </button>
          )}
          <button
            onClick={() => setShowModal(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
          >
            Delete
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Are you sure?
            </h2>
            <p className="text-gray-600 mb-6">
              Do you really want to delete this task?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
