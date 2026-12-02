import { useTranslations } from "@/i18n";
import { cn } from "@/utils";
import { Link } from "react-router";
import type { SubItem } from "./types";

interface SidebarSubmenuItemProps {
  subItem: SubItem;
  isActive: boolean;
}

export default function SidebarSubmenuItem({
  subItem,
  isActive,
}: SidebarSubmenuItemProps) {
  const t = useTranslations("sidebar");

  return (
    <li>
      <Link
        to={subItem.path}
        target={subItem.target}
        className={cn(
          "group menu-dropdown-item flex items-center gap-2.5",
          isActive
            ? "menu-dropdown-item-active"
            : "menu-dropdown-item-inactive",
        )}
      >
        {subItem.icon && (
          <span
            className={cn(
              "shrink-0 size-4 flex items-center justify-center transition-colors",
              isActive
                ? "text-brand-500 dark:text-brand-400"
                : "text-gray-400 group-hover:text-gray-700 dark:text-gray-500 dark:group-hover:text-gray-300",
            )}
          >
            {subItem.icon}
          </span>
        )}
        <span className="whitespace-normal leading-tight">{t(`items.${subItem.key}`)}</span>
        <span className="ms-auto flex items-center gap-1">
          {subItem.new && (
            <span
              className={cn(
                "ms-auto menu-dropdown-badge",
                isActive
                  ? "menu-dropdown-badge-active"
                  : "menu-dropdown-badge-inactive",
              )}
            >
              {t("badges.new")}
            </span>
          )}
          {subItem.pro && (
            <span
              className={cn(
                "ms-auto menu-dropdown-badge-pro",
                isActive
                  ? "menu-dropdown-badge-pro-active"
                  : "menu-dropdown-badge-pro-inactive",
              )}
            >
              {t("badges.pro")}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}
