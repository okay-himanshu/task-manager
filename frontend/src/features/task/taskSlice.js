import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../utils/axios";
import { io } from "socket.io-client";

const socket = io("https://task-manager-backend.vercel.app");

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (_, { getState }) => {
    const { user } = getState().auth;
    const response = await axios.get("/tasks", {
      headers: { Authorization: `Bearer ${user.token}` },
    });
    return response.data;
  }
);

export const addTask = createAsyncThunk(
  "tasks/add",
  async (taskData, { getState }) => {
    const { user } = getState().auth;
    const response = await axios.post("/tasks", taskData, {
      headers: { Authorization: `Bearer ${user.token}` },
    });
    return response.data;
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, updates }, { getState }) => {
    const { user } = getState().auth;
    const response = await axios.put(`/tasks/${id}`, updates, {
      headers: { Authorization: `Bearer ${user.token}` },
    });
    return response.data;
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id, { getState }) => {
    const { user } = getState().auth;
    await axios.delete(`/tasks/${id}`, {
      headers: { Authorization: `Bearer ${user.token}` },
    });
    return id;
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { items: [], page: 1, totalPages: 1, totalTasks: 0 },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.items = action.payload.tasks;
      state.page = action.payload.page;
      state.totalPages = action.payload.totalPages;
      state.totalTasks = action.payload.totalTasks;
    });

    builder.addCase(addTask.fulfilled, (state, action) => {
      state.items.push(action.payload);
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const index = state.items.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) state.items[index] = action.payload;
    });
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.items = state.items.filter((t) => t._id !== action.payload);
    });
  },
});

socket.on("taskAction", (action) => {
  console.log("Live update:", action);
});

export default tasksSlice.reducer;
