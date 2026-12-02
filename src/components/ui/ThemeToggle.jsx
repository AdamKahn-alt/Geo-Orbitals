import { IoIosMoon, IoIosSunny } from "react-icons/io";
import { useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  const handleToggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <div className="fixed bottom-20 right-10 z-9999999">
      {theme === "dark" ? (
        <IoIosSunny
          className="cursor-pointer text-3xl "
          onClick={handleToggleTheme}
        />
      ) : (
        <IoIosMoon
          className="cursor-pointer text-3xl"
          onClick={handleToggleTheme}
        />
      )}
    </div>
  );
}
