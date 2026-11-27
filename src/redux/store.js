import { configureStore } from "@reduxjs/toolkit";
import phonebookReducer from "./contactSlice";

export const store = configureStore({
  reducer: {
    phonebook: phonebookReducer
  }
})