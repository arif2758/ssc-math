"use client";

// import "@ant-design/v5-patch-for-react-19";

import { App, ConfigProvider, theme as antdTheme } from "antd";
import enUS from "antd/locale/en_US";
import bnBD from "antd/locale/bn_BD";

import {
  createContext,
  useContext,
  useMemo,
  useCallback,
} from "react";

import { useTheme as useNextTheme } from "next-themes";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export default function ThemeProvider({
  children,
  lang = "en",
}: {
  children: React.ReactNode;
  lang?: string;
}) {
  const { resolvedTheme, setTheme } = useNextTheme();

  // normalize theme
  const theme: Theme =
    resolvedTheme === "light" ? "light" : "dark";

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const antdConfig = useMemo(
    () => ({
      locale: lang === "bn" ? bnBD : enUS,
      theme: {
        algorithm:
          theme === "dark"
            ? antdTheme.darkAlgorithm
            : antdTheme.defaultAlgorithm,
      },
    }),
    [theme, lang]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ConfigProvider {...antdConfig}>
        <App>{children}</App>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}