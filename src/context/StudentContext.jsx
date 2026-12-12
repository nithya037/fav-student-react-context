import { createContext, useContext, useState } from "react";

// 1. Create the context
const StudentContext = createContext(null);

// 2. Provider holds the global favourites state and the actions on it
export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    setFavourites((prev) =>
      prev.some((s) => s.id === student.id) ? prev : [...prev, student] // block duplicates
    );
  };

  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((s) => s.id !== id));
  };

  const isFavourite = (id) => favourites.some((s) => s.id === id);

  return (
    <StudentContext.Provider
      value={{ favourites, addFavourite, removeFavourite, isFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// 3. Custom hook so components just call useStudents()
export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudents must be used inside <StudentProvider>");
  return ctx;
}
