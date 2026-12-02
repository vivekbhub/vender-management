// import NotificationDropdown from "@/components/shared/header/notification-dropdown";
import ThemeToggleButton from "@/components/shared/header/theme-toggler";
import UserDropdown from "@/components/shared/header/user-dropdown";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { useTranslations } from "@/i18n";
import { MenuTwoIcon, XIcon } from "@/icons";
import { Link } from "react-router";

export default function AppHeader() {
  const t = useTranslations("header");
  const { openMobile, toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-40 flex w-full shrink-0 border-b border-gray-200 bg-white md:px-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex grow flex-row items-center justify-between w-full">
        {/* Left side content */}
        <div className="flex items-center gap-2 py-3 sm:gap-4 md:py-4">
          <Button
            variant="outline"
            size="icon"
            className="text-gray-500 lg:size-11 dark:text-gray-400"
            onClick={toggleSidebar}
            aria-label={t("toggleSidebar")}
          >
            {openMobile ? (
              <XIcon className="size-6" />
            ) : (
              <MenuTwoIcon className="size-auto! rtl:-scale-x-100" />
            )}
          </Button>

          <Link to="/" className="flex items-center gap-2.5 md:hidden">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white shadow-xs">
              <svg
                className="size-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="7" height="9" x="3" y="3" rx="1" />
                <rect width="7" height="5" x="14" y="3" rx="1" />
                <rect width="7" height="9" x="14" y="12" rx="1" />
                <rect width="7" height="5" x="3" y="16" rx="1" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">
                Admin Panel
              </span>
              <span className="text-[10px] font-medium text-brand-600 dark:text-brand-400">
                Dashboard
              </span>
            </div>
          </Link>
        </div>

        {/* Right side content */}
        <div className="flex items-center justify-end gap-4 py-3 md:py-4">
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggleButton />
          </div>

          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
