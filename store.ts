import { configureStore } from "@reduxjs/toolkit";
import placeholderUserReducer from "../redux/slices/userSlice";
import dummyUserReducer from "../redux/slices/dummyUserSlice";

export const store = configureStore({
  reducer: {
    placeholderUsers: placeholderUserReducer,
    dummyUsers: dummyUserReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
