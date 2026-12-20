import { configureStore, createSlice } from "@reduxjs/toolkit";
const filters = createSlice({
  name: "filters",
  initialState: { genre: "todos", search: "", availability: "available" },
  reducers: {
    setGenre(state, action) {
      state.genre = action.payload;
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    setAvailability(state, action) {
      state.availability = action.payload;
    },
    resetFilters() {
      return { genre: "todos", search: "", availability: "available" };
    },
  },
});
export const { setGenre, setSearch, setAvailability, resetFilters } =
  filters.actions;
export function createAppStore() {
  return configureStore({ reducer: { filters: filters.reducer } });
}
