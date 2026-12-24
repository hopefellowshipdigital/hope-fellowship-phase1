import Image from "next/image";
import Link from "next/link";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { siteConfig } from "@/config/site";

/** SiteHeader — a plain white bar on every page, so the logo and
 *  navigation stay legible whatever sits beneath it. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:h-[6.25rem] lg:px-11">
        <Link href="/" className="flex items-center rounded-lg">
          <Image
            src="/brand/logo.png"
            alt={siteConfig.name}
            width={1095}
            height={715}
            priority
            className="h-14 w-auto lg:h-[4.5rem]"
          />
        </Link>

        <DesktopNavigation />
        <MobileNavigation />
      </div>
    </header>
  );
}
