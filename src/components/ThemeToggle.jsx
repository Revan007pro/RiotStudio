import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Lee el tema guardado o la preferencia del sistema
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDark = saved === "dark" || (!saved && prefersDark);
    
    setIsDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle("dark", newDark)
    
    const bodyP = document.getElementById("bodyPage")
    if (bodyP) {
      bodyP.style.background = newDark ? "black" : "white"
    }

    localStorage.setItem("theme", newDark ? "dark" : "light")
  }

  return (
    <div className="fixed top-6 left-6 z-[100]">
      <button
        onClick={toggleTheme}
        className=" fixed right-10 bottom-end z-50 mt-5
        p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Toggle Theme"
      >
        <svg className="w-6 h-6 text-white hover:text-gray-300">
          <use href={isDark ? "/iconos.svg#moonIcono" : "/iconos.svg#solIcono"} />
        </svg>
      </button>
    </div>
  );
}