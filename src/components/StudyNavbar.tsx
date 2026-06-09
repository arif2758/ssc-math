"use client";

import { Navbar } from "nextra-theme-docs";
import Image from "next/image";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function StudyNavbar() {
  return (
    <Navbar
      logo={
        <div className="flex items-center">
          <Image
            src="/mest-navbar-logo.svg"
            alt="Platform Logo"
            width={180}
            height={48}
            className="!h-[32px] sm:!h-[42px] md:!h-[46px] w-auto object-contain"
            priority
            unoptimized
          />
        </div>
      }
    >
      <ThemeSwitcher key="study-theme-switcher" />
    </Navbar>
  );
}
  