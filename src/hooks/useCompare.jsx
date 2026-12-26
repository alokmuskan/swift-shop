
    import { useState, useEffect, createContext, useContext } from "react";

    const CompareContext = createContext();

    export function CompareProvider({ children }) {
      const [list, setList] = useState(() => {
        const stored = localStorage.getItem("compare");
        return stored ? JSON.parse(stored) : [];
      });

      useEffect(() => {
        localStorage.setItem("compare", JSON.stringify(list));
      }, [list]);

      const addToCompare = (product) => {
        setList((prev) => {
          if (prev.find((p) => p.id === product.id)) return prev;
          if (prev.length >= 3) return prev; // limit to 3 for side‑by‑side view
          return [...prev, product];
        });
      };

      const removeFromCompare = (id) => {
        setList((prev) => prev.filter((p) => p.id !== id));
      };

      const isInCompare = (id) => !!list.find((p) => p.id === id);

      return (
        <CompareContext.Provider
          value={{ list, addToCompare, removeFromCompare, isInCompare }}
        >
          {children}
        </CompareContext.Provider>
      );
    }

    export function useCompare() {
      return useContext(CompareContext);
    }
  