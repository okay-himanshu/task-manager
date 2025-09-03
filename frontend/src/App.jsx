import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h1 className="text-4xl font-bold mb-4">
          {user ? `Welcome back, ${user.name}!` : "Task Manager"}
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          {user
            ? "Manage your tasks efficiently and track your progress."
            : "Organize your tasks, stay productive, and track progress in real-time."}
        </p>

        {user && (
          <NavLink
            to="/dashboard"
            className={"bg-blue-400 text-white p-2 rounded-full"}
          >
            Go to dashboard to create your tasks
          </NavLink>
        )}

        {!user && (
          <div className="flex gap-4">
            <Link
              to="/login"
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
