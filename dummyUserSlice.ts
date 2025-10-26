import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface DummyUserState {
  data: DummyUser[];
  loading: boolean;
  error: string | null;
  search: string;
}

const initialState: DummyUserState = {
  data: [],
  loading: false,
  error: null,
  search: "",
};

export const fetchDummyUsers = createAsyncThunk(
  "dummyUsers/fetch",
  async () => {
    const res = await axios.get("https://dummyjson.com/users");
    return res.data.users;
  }
);

const dummyUserSlice = createSlice({
  name: "dummyUsers",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    reorderUsers: (state, action: PayloadAction<DummyUser[]>) => {
      state.data = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDummyUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDummyUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDummyUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch dummy users";
      });
  },
});

export const { setSearch, reorderUsers } = dummyUserSlice.actions;
export default dummyUserSlice.reducer;
