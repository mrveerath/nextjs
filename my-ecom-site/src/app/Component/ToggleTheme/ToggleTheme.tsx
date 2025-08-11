'use client';
import { useAppContext } from "@/app/Context/AppProvider";
import dynamic from "next/dynamic";
import { FaSun, FaMoon } from "react-icons/fa";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useAppContext()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-white"
      aria-label="Toggle theme"
    >
      {theme === "light" ? <FaMoon /> : <FaSun />}
    </button>
  );
}

export default dynamic(() => Promise.resolve(ThemeToggleButton), { ssr: false });