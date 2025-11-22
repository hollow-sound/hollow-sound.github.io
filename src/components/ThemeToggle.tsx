import { createSignal, onMount } from "solid-js";
import { Sun, Moon } from "lucide-solid";

const ThemeToggle = () => {
  const [theme, setTheme] = createSignal<"light" | "dark">("dark");

  onMount(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const currentTheme = savedTheme || "dark";
    setTheme(currentTheme);
    document.documentElement.setAttribute("data-theme", currentTheme);
  });

  const toggleTheme = () => {
    const newTheme = theme() === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      class="p-2 rounded-md transition-colors duration-150 hover:bg-base-300"
      aria-label="Toggle theme"
      title={`Switch to ${theme() === "light" ? "dark" : "light"} mode`}
    >
      {theme() === "light" ? (
        <Moon size={18} class="text-base-content" />
      ) : (
        <Sun size={18} class="text-base-content" />
      )}
    </button>
  );
};

export default ThemeToggle;
