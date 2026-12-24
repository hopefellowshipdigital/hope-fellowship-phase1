"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PrimaryButton } from "@/components/ui/buttons";
import { headerNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {headerNavigation.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-xl px-4 py-2.5 text-[1.0625rem] font-semibold transition-colors duration-150",
              isActive ? "bg-sand text-midnight" : "text-midnight hover:bg-muted"
            )}
          >
            {item.label}
          </Link>
        );
      })}
      <PrimaryButton
        href="/plan-your-visit"
        className="ml-3 bg-midnight text-white hover:bg-primary"
      >
        Plan your visit
      </PrimaryButton>
    </nav>
  );
}
