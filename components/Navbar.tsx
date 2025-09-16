import { useEffect, useState } from "react";
import {
  Menu,
  Search,
  Sun,
  Moon,
  Home,
  Camera,
  Video,
  Pen,
  File,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar() {
  const [theme, setTheme] = useState("dark");

  // Apply theme to <html> root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-white dark:bg-gray-900 dark:border-gray-700">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700"></div>
        <span className="font-semibold flex items-center dark:text-gray-200">
          auwal.dev<ChevronDown />
        </span>
      </div>
      <div className="hidden md:flex items-center shadow-lg rounded-lg p-4 gap-4 gap-4 text-gray-600 dark:text-gray-300">
        <Home className="w-5 h-5 shadow-lg rounded-lg " color="black" />
        <Camera className="w-5 h-5 shadow-lg rounded-lg " color="black" />
        <Video className="w-5 h-5 shadow-lg rounded-lg " color="black" />
        <Pen className="w-5 h-5 shadow-lg rounded-lg " color="black" />
        <Pen className="w-5 h-5 shadow-lg rounded-lg " color="black" />
        <File className="w-5 h-5 shadow-lg rounded-lg " color="black" />
      </div>

      <div className="flex items-center gap-4">
        {/* Center icons */}

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            Gallery
          </Button>
          <Button variant="ghost" size="sm">
            Support
          </Button>

          {/* 👇 Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-gray-800" />
            ) : (
              <Sun className="w-5 h-5 text-yellow-400" />
            )}
          </button>

          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700"></div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
