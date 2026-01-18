import { NavLink } from "react-router-dom";
import { sidebarItems } from "./sidebar.config";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../shared/theme/ThemeContext";

export function Sidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="w-64 border-r px-4 py-6 hidden md:block border-2 border-red-500">
      {/* Logo */}
      <div className="text-2xl font-bold mb-8">Instagram</div>

      <nav className="flex flex-col gap-1">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-md transition
              ${isActive
                ? "font-semibold bg-gray-100"
                : "hover:bg-gray-50"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <button
        onClick={toggleTheme}
        className="mt-auto flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        {theme === "dark" ? <Sun /> : <Moon />}
        <span className="text-sm">
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </span>
      </button>
    </aside>
  );
}
