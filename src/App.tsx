import AppLayout from "@/components/layout/app-layout";
import CalendarPage from "@/pages/main/calendar";
import EcommercePage from "@/pages/main/dashboard/ecommerce";
import FormElementsPage from "@/pages/main/forms/form-elements";
import { BlankPage, Error404Page } from "@/pages/main/pages";
import ProfilePage from "@/pages/main/profile";
import BasicTablesPage from "@/pages/main/tables/basic-tables";
import OutsourcingPage from "@/pages/main/production/outsourcing";
import WorkshopPage from "@/pages/main/production/workshop";
import OrdersPage from "@/pages/main/production/orders";
import ErpOverviewPage from "@/pages/main/erp/overview";
import ErpInventoryPage from "@/pages/main/erp/inventory";
import ErpProcurementPage from "@/pages/main/erp/procurement";
import ErpVendorsPage from "@/pages/main/erp/vendors";
import RoleManagerPage from "@/pages/main/vendor/role-manager";
import ProductOrderListPage from "@/pages/main/vendor/product-orders";
import VendorListPage from "@/pages/main/vendor/vendor-list";
import AssignOrderPage from "@/pages/main/vendor/assign-order";
import VendorDashboardPage from "@/pages/main/vendor/dashboard";
import VendorPaymentManagementPage from "@/pages/main/vendor/payment-management";
import ErpWorkOrdersPage from "@/pages/main/erp/work-orders";
import ErpInvoicesPage from "@/pages/main/erp/invoices";
import { AuthLayout, SignInPage, SignUpPage } from "@/pages/others/auth";
import BarChartPage from "@/pages/others/charts/bar-chart";
import LineChartPage from "@/pages/others/charts/line-chart";
import Alerts from "@/pages/others/ui-elements/alerts";
import Avatars from "@/pages/others/ui-elements/avatars";
import Badges from "@/pages/others/ui-elements/badges";
import Buttons from "@/pages/others/ui-elements/buttons";
import Images from "@/pages/others/ui-elements/images";
import Videos from "@/pages/others/ui-elements/videos";
import "flatpickr/dist/flatpickr.css";
import { Navigate, Route, Routes } from "react-router";

export default function App() {
  return (
    <Routes>
      {/* Dashboard Layout */}
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/vendor" replace />} />
        <Route path="/ecommerce" element={<EcommercePage />} />

        {/* Others Page */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/blank" element={<BlankPage />} />

        {/* Forms */}
        <Route path="/form-elements" element={<FormElementsPage />} />

        {/* Tables */}
        <Route path="/basic-tables" element={<BasicTablesPage />} />

        {/* Production & Dispatch Lifecycle */}
        <Route path="/production/outsourcing" element={<OutsourcingPage />} />
        <Route path="/production/workshop" element={<WorkshopPage />} />
        <Route path="/production/orders" element={<OrdersPage />} />
        <Route
          path="/production"
          element={<Navigate to="/production/outsourcing" replace />}
        />

        {/* ERP Enterprise Modules */}
        <Route path="/erp/overview" element={<ErpOverviewPage />} />
        <Route path="/erp/inventory" element={<ErpInventoryPage />} />
        <Route path="/erp/procurement" element={<ErpProcurementPage />} />
        <Route path="/erp/vendors" element={<ErpVendorsPage />} />
        {/* Vendor Management Sub-pages */}
        <Route path="/vendor" element={<VendorDashboardPage />} />
        <Route path="/vendor/roles" element={<RoleManagerPage />} />
        <Route path="/vendor/product-orders" element={<ProductOrderListPage />} />
        <Route path="/vendor/vendor-list" element={<VendorListPage />} />
        <Route path="/vendor/assign-order" element={<AssignOrderPage />} />
        <Route path="/vendor/payments" element={<VendorPaymentManagementPage />} />
        <Route path="/erp/work-orders" element={<ErpWorkOrdersPage />} />
        <Route path="/erp/invoices" element={<ErpInvoicesPage />} />
        <Route path="/erp" element={<Navigate to="/erp/overview" replace />} />

        {/* Ui Elements */}
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/avatars" element={<Avatars />} />
        <Route path="/badge" element={<Badges />} />
        <Route path="/buttons" element={<Buttons />} />
        <Route path="/images" element={<Images />} />
        <Route path="/videos" element={<Videos />} />

        {/* Charts */}
        <Route path="/line-chart" element={<LineChartPage />} />
        <Route path="/bar-chart" element={<BarChartPage />} />
      </Route>

      {/* Auth Layout */}
      <Route element={<AuthLayout />}>
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Route>

      {/* Full-width / Error / Status Pages */}
      <Route path="/error-404" element={<Error404Page />} />

      {/* Fallback Route */}
      <Route path="*" element={<Error404Page />} />
    </Routes>
  );
}
