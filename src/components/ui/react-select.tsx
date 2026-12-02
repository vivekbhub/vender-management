import { useState, useEffect } from "react";
import Select, { type Props as SelectProps, type GroupBase } from "react-select";

export function ReactSelect<
  Option,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>
>(props: SelectProps<Option, IsMulti, Group>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Select<Option, IsMulti, Group>
      menuPortalTarget={mounted && typeof document !== "undefined" ? document.body : undefined}
      menuPosition="fixed"
      menuPlacement="auto"
      closeMenuOnScroll={false}
      styles={{
        menuPortal: (base) => ({
          ...base,
          zIndex: 999999,
          pointerEvents: "auto",
        }),
        menu: (base) => ({
          ...base,
          zIndex: 999999,
          pointerEvents: "auto",
        }),
      }}
      unstyled
      classNames={{
        container: () => "w-full text-start",
        control: ({ isFocused, isDisabled }) =>
          `flex min-h-10 w-full items-center justify-between rounded-xl border px-3 text-sm cursor-pointer transition-all ${
            isFocused
              ? "border-brand-500 ring-1 ring-brand-500 dark:border-brand-400 dark:ring-brand-400"
              : "border-gray-200 hover:border-gray-300 dark:border-white/10 dark:hover:border-white/20"
          } ${
            isDisabled
              ? "cursor-not-allowed bg-gray-50 opacity-60 dark:bg-white/5"
              : "bg-white dark:bg-dark-2 dark:text-white"
          }`,
        valueContainer: () => "flex flex-1 items-center gap-1.5 py-1 text-gray-800 dark:text-white min-w-0 truncate",
        singleValue: () => "truncate text-gray-800 dark:text-white text-sm",
        placeholder: () => "text-gray-400 dark:text-gray-500 text-sm truncate",
        input: () => "text-gray-800 dark:text-white text-sm font-normal",
        indicatorsContainer: () => "flex items-center gap-1 text-gray-400 dark:text-gray-500",
        dropdownIndicator: ({ isFocused }) =>
          `p-1 transition-transform ${isFocused ? "text-brand-500" : "hover:text-gray-600 dark:hover:text-gray-300"}`,
        clearIndicator: () => "p-1 hover:text-error cursor-pointer",
        indicatorSeparator: () => "h-4 w-px bg-gray-200 dark:bg-white/10 mx-1",
        menuPortal: () => "z-[999999] pointer-events-auto",
        menu: () =>
          "mt-1.5 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-theme-lg dark:border-white/10 dark:bg-dark-2 z-[999999] pointer-events-auto",
        menuList: () => "max-h-60 overflow-y-auto p-1 custom-scrollbar text-sm",
        option: ({ isFocused, isSelected, isDisabled }) =>
          `flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
            isDisabled
              ? "cursor-not-allowed opacity-40 text-gray-400"
              : isSelected
                ? "bg-brand-500 text-white font-medium"
                : isFocused
                  ? "bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white"
                  : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5"
          }`,
        noOptionsMessage: () => "p-3 text-center text-xs text-gray-400",
      }}
      {...props}
    />
  );
}

export default ReactSelect;
