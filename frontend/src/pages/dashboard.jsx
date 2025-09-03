import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../features/task/taskSlice";
import TaskForm from "../components/taskForm";
import TaskItem from "../components/taskItem";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.tasks);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      dispatch(fetchTasks());
    }
  }, [user, dispatch, navigate]);

  const taskList = Array.isArray(items) ? items : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold text-gray-800">My Tasks</h1>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <TaskForm />
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Task List
          </h2>
          <div className="flex flex-col gap-3">
            {taskList.length > 0 ? (
              taskList.map((task) => <TaskItem key={task._id} task={task} />)
            ) : (
              <p className="text-gray-500 text-center py-6">No tasks found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
