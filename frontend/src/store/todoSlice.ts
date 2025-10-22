import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { Todo } from "../types";

const API_URL = "http://localhost:4000/todos";

// Async Thunks (for API calls)
export const fetchTodos = createAsyncThunk("todos/fetch", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

export const addTodo = createAsyncThunk("todos/add", async (text: string) => {
  const res = await axios.post(API_URL, { text });
  return res.data;
});

export const toggleTodo = createAsyncThunk("todos/toggle", async (id: number) => {
  const res = await axios.patch(`${API_URL}/${id}`);
  return res.data;
});

export const deleteTodo = createAsyncThunk("todos/delete", async (id: number) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
});

interface TodoState {
  todos: Todo[];
  loading: boolean;
}

const initialState: TodoState = {
  todos: [],
  loading: false,
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.todos = action.payload;
        state.loading = false;
      })
      .addCase(addTodo.fulfilled, (state, action: PayloadAction<Todo>) => {
        state.todos.push(action.payload);
      })
      .addCase(toggleTodo.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.todos = action.payload;
      })
      .addCase(deleteTodo.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.todos = action.payload;
      });
  },
});

export default todoSlice.reducer;
