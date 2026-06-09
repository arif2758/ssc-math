"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className="flex items-center space-x-2 cursor-pointer select-none"
      onClick={toggleTheme}
    >
      {theme === "dark" ? (
        <SunOutlined
          className="text-xl"
          style={{
            color: "#fbbf24",
          }}
        />
      ) : (
        <MoonOutlined className="text-xl" />
      )}
    </div>
  );
}
 