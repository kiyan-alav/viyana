"use client";
import { HeroUIProvider } from "@heroui/react";

function NextProvider({ children }: { children: React.ReactNode }) {
  return <HeroUIProvider>{children}</HeroUIProvider>;
}

export default NextProvider;
