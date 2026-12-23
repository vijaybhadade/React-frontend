import {
  createContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";

const ThemeContext = createContext();

const ChangeContext = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const valueContext = useMemo(
    () => ({ theme, toggleTheme }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={valueContext}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ChangeContext, ThemeContext };
