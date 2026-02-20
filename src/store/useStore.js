import { create } from "zustand";

export const useStore = create((set) => ({
  filters: {
    jobType: "",
    experienceLevel: "",
    skills: [],
    salary: [0, 200000],
    search: "",
    sort: "date",
    view: "grid",
    page: 1
  },
  bookmarks: JSON.parse(localStorage.getItem("bookmarks")) || [],

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters }
    })),

  toggleBookmark: (id) =>
    set((state) => {
      const exists = state.bookmarks.includes(id);
      const updated = exists
        ? state.bookmarks.filter((b) => b !== id)
        : [...state.bookmarks, id];

      localStorage.setItem("bookmarks", JSON.stringify(updated));
      return { bookmarks: updated };
    }),

  clearFilters: () =>
    set({
      filters: {
        jobType: "",
        experienceLevel: "",
        skills: [],
        salary: [0, 200000],
        search: "",
        sort: "date",
        view: "grid",
        page: 1
      }
    })
}));