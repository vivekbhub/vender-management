import {
  DocIcon,
  DollarIcon,
  LayerIcon,
  PieChartIcon,
  TaskIcon,
  UserCircleIcon,
  UsersIcon,
} from "@/icons";
import type { NavItem } from "./types";

export const navItems: NavItem[] = [
  /*
  {
    icon: <LayoutGridIcon className="size-6" />,
    key: "dashboard",
    subItems: [{ key: "ecommerceHome", path: "/" }],
  },
  */
  {
    icon: <UsersIcon className="size-6" />,
    key: "vendorManagement",
    subItems: [
      {
        key: "vmDashboard",
        path: "/vendor",
        pro: false,
        icon: <PieChartIcon className="size-4" />,
      },
      {
        key: "vmRoleManager",
        path: "/vendor/roles",
        pro: false,
        icon: <UserCircleIcon className="size-4" />,
      },
      {
        key: "vmProductOrders",
        path: "/vendor/product-orders",
        pro: false,
        icon: <DocIcon className="size-4" />,
      },
      {
        key: "vmVendorList",
        path: "/vendor/vendor-list",
        pro: false,
        icon: <LayerIcon className="size-4" />,
      },
      {
        key: "vmAssignOrder",
        path: "/vendor/assign-order",
        pro: false,
        icon: <TaskIcon className="size-4" />,
      },
      {
        key: "vmPayments",
        path: "/vendor/payments",
        pro: false,
        icon: <DollarIcon className="size-4" />,
      },
    ],
  },
  /*
  {
    icon: <TruckDeliveryIcon className="size-6" />,
    key: "productionHub",
    subItems: [
      { key: "outsourcedProducts", path: "/production/outsourcing", pro: false },
      { key: "workshopProducts", path: "/production/workshop", pro: false },
      { key: "orderDispatch", path: "/production/orders", pro: false },
    ],
  },
  {
    icon: <DatabaseIcon className="size-6" />,
    key: "erpSystem",
    subItems: [
      { key: "erpOverview", path: "/erp/overview", pro: false },
      { key: "erpInventory", path: "/erp/inventory", pro: false },
      { key: "erpProcurement", path: "/erp/procurement", pro: false },
      { key: "erpVendors", path: "/erp/vendors", pro: false },
      { key: "erpWorkOrders", path: "/erp/work-orders", pro: false },
      { key: "erpInvoices", path: "/erp/invoices", pro: false },
    ],
  },
  {
    icon: <CalendarIcon className="size-6" />,
    key: "calendar",
    path: "/calendar",
  },
  {
    icon: <UserCircleIcon className="size-6" />,
    key: "userProfile",
    path: "/profile",
  },
  {
    key: "forms",
    icon: <ListIcon className="size-6" />,
    subItems: [{ key: "formElements", path: "/form-elements", pro: false }],
  },
  {
    key: "tables",
    icon: <TableIcon className="size-6" />,
    subItems: [{ key: "basicTables", path: "/basic-tables", pro: false }],
  },
  {
    key: "pages",
    icon: <PageIcon className="size-6" />,
    subItems: [
      { key: "blankPage", path: "/blank" },
      { key: "error404", path: "/error-404" },
    ],
  },
  */
];

export const othersItems: NavItem[] = [
  /*
  {
    icon: <PieChartIcon className="size-6" />,
    key: "charts",
    subItems: [
      { key: "lineChart", path: "/line-chart", pro: false },
      { key: "barChart", path: "/bar-chart", pro: false },
    ],
  },
  {
    icon: <BoxIcon className="size-6" />,
    key: "uiElements",
    subItems: [
      { key: "alerts", path: "/alerts" },
      { key: "avatar", path: "/avatars" },
      { key: "badge", path: "/badge" },
      { key: "buttons", path: "/buttons" },
      { key: "images", path: "/images" },
      { key: "videos", path: "/videos" },
    ],
  },
  {
    icon: <PluginIcon className="size-6" />,
    key: "authentication",
    subItems: [
      { key: "signIn", path: "/signin", pro: false },
      { key: "signUp", path: "/signup", pro: false },
    ],
  },
  */
];

export const supportItems: NavItem[] = [];
