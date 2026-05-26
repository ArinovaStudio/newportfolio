"use client";

import { useTheme } from "next-themes";
import SmoothScroll from "./providers/SmoothScroll";
import { useEffect } from "react";
import { CursorProvider } from "@/elements/CursorContext";
import CustomCursor from "@/elements/Cursor";
import { ViewTransitions } from "next-view-transitions";
import MainLayout from "./MainLayout";
export default function Providers({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme();
  useEffect(() => {
    setTheme("dark");
  }, []);
  return <SmoothScroll>
    <CursorProvider>
      <CustomCursor />
      <ViewTransitions>
        <MainLayout>
          {children}
        </MainLayout>
      </ViewTransitions>
    </CursorProvider>
  </SmoothScroll>;
}