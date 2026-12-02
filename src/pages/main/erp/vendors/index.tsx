import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import {
  CheckCircleIcon,
  ClockIcon,
  DocIcon,
  TruckDeliveryIcon,
  UsersIcon,
} from "@/icons";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { ErpNavTabs } from "../nav-tabs";
import AssignOrderModal from "./assign-order-modal";
import { dummyVendorOrdersData, dummyVendorsData } from "./data";
import DeleteVendorModal from "./delete-vendor-modal";
import ManageQtyModal from "./manage-qty-modal";
import RevisionHistoryModal from "./revision-history-modal";
import type { ErpVendor, VendorOrder } from "./types";
import VendorDetailPage from "./vendor-detail-page";
import VendorDirectoryTable from "./vendor-directory-table";
import VendorModal from "./vendor-modal";
import VendorOrdersTable from "./vendor-orders-table";

export default function ErpVendorsPage() {
  const [vendors, setVendors] = useState<ErpVendor[]>(dummyVendorsData);
  const [orders, setOrders] = useState<VendorOrder[]>(dummyVendorOrdersData);
  const [activeMainTab, setActiveMainTab] = useState<"orders" | "vendors">(
    "orders",
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedVendorId = searchParams.get("vendorId");
  const selectedVendor = vendors.find((v) => v.id === selectedVendorId);

  // Modals state
  const [vendorToEdit, setVendorToEdit] = useState<ErpVendor | null>(null);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);

  const [vendorToDelete, setVendorToDelete] = useState<ErpVendor | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [orderToAssign, setOrderToAssign] = useState<VendorOrder | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

  const [orderToReviewRevision, setOrderToReviewRevision] =
    useState<VendorOrder | null>(null);
  const [isRevisionModalOpen, setIsRevisionModalOpen] = useState(false);

  const [orderToManageQty, setOrderToManageQty] = useState<VendorOrder | null>(
    null,
  );
  const [isManageQtyModalOpen, setIsManageQtyModalOpen] = useState(false);

  // Computed summary metrics
  const marchOrders = useMemo(
    () => orders.filter((o) => o.month === "March-2026"),
    [orders],
  );
  const marchTotalValue = useMemo(
    () => marchOrders.reduce((sum, o) => sum + o.totalAmount, 0),
    [marchOrders],
  );
  const totalCommittedValue = useMemo(
    () => orders.reduce((sum, o) => sum + o.totalAmount, 0),
    [orders],
  );

  const totalGivenQty = useMemo(
    () => orders.reduce((sum, o) => sum + (o.givenQuantity || 0), 0),
    [orders],
  );
  const totalCompletedQty = useMemo(
    () => orders.reduce((sum, o) => sum + (o.completedQuantity || 0), 0),
    [orders],
  );
  const totalRejectedQty = useMemo(
    () => orders.reduce((sum, o) => sum + (o.rejectedQuantity || 0), 0),
    [orders],
  );
  const avgYieldRate = useMemo(() => {
    if (totalGivenQty === 0) return 100;
    return Math.round((totalCompletedQty / totalGivenQty) * 100 * 10) / 10;
  }, [totalGivenQty, totalCompletedQty]);

  // CRUD Handlers
  const handleSaveVendor = (savedVendor: ErpVendor) => {
    setVendors((prev) => {
      const exists = prev.some((v) => v.id === savedVendor.id);
      if (exists) {
        return prev.map((v) => (v.id === savedVendor.id ? savedVendor : v));
      }
      return [savedVendor, ...prev];
    });
  };

  const handleDeleteVendor = (id: string) => {
    setVendors((prev) => prev.filter((v) => v.id !== id));
    if (selectedVendorId === id) {
      setSearchParams({});
    }
  };

  const handleAssignOrder = (
    orderId: string,
    vendorId: string,
    givenDate: string,
    deliveryDueDate: string,
    givenQuantity: number,
    notes: string,
  ) => {
    const targetVendor = vendors.find((v) => v.id === vendorId);
    if (!targetVendor) return;

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            assignedVendorId: targetVendor.id,
            assignedVendorName: targetVendor.name,
            givenDate: givenDate || ord.givenDate,
            deliveryDueDate: deliveryDueDate || ord.deliveryDueDate,
            givenQuantity: givenQuantity || ord.givenQuantity,
            totalAmount: Math.round(
              (givenQuantity || ord.givenQuantity) * ord.unitPrice,
            ),
            notes: notes || ord.notes,
            status: ord.status === "draft" ? "assigned" : ord.status,
          };
        }
        return ord;
      }),
    );
  };

  const handleUpdateQty = (
    orderId: string,
    givenQuantity: number,
    completedQuantity: number,
    rejectedQuantity: number,
    rejectionReason: string,
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const safeGiven = Math.max(givenQuantity, 1);
          const calculatedYield =
            Math.round((completedQuantity / safeGiven) * 100 * 10) / 10;
          return {
            ...ord,
            givenQuantity,
            completedQuantity,
            rejectedQuantity,
            rejectionReason: rejectionReason || ord.rejectionReason,
            yieldRate: calculatedYield,
            totalAmount: Math.round(givenQuantity * ord.unitPrice),
          };
        }
        return ord;
      }),
    );
  };

  // If a vendor detail view is requested via URL searchParams
  if (selectedVendor) {
    return (
      <div>
        <PageMeta
          title={`${selectedVendor.name} | Vendor Management Admin | TailAdmin`}
          description={`Contract dossier, primary contact CRUD, and assigned purchase orders for ${selectedVendor.name}.`}
        />

        <PageBreadcrumb pageTitle={`Vendor: ${selectedVendor.name}`} />

        <div className="mb-6">
          <ErpNavTabs />
        </div>

        <VendorDetailPage
          vendor={selectedVendor}
          orders={orders}
          onBack={() => setSearchParams({})}
          onEditVendor={(v) => {
            setVendorToEdit(v);
            setIsVendorModalOpen(true);
          }}
          onOpenAssignModal={(ord) => {
            setOrderToAssign(ord);
            setIsAssignModalOpen(true);
          }}
          onOpenRevisionModal={(ord) => {
            setOrderToReviewRevision(ord);
            setIsRevisionModalOpen(true);
          }}
          onOpenManageQtyModal={(ord) => {
            setOrderToManageQty(ord);
            setIsManageQtyModalOpen(true);
          }}
        />

        {/* Edit Contact Modal */}
        <VendorModal
          open={isVendorModalOpen}
          onOpenChange={setIsVendorModalOpen}
          vendor={vendorToEdit}
          onSave={handleSaveVendor}
        />

        {/* Assign Order Modal */}
        <AssignOrderModal
          open={isAssignModalOpen}
          onOpenChange={setIsAssignModalOpen}
          order={orderToAssign}
          vendors={vendors}
          onAssign={handleAssignOrder}
        />

        {/* Revision History Modal */}
        <RevisionHistoryModal
          open={isRevisionModalOpen}
          onOpenChange={setIsRevisionModalOpen}
          order={orderToReviewRevision}
        />

        {/* Manage Quantity & Scrap Modal */}
        <ManageQtyModal
          open={isManageQtyModalOpen}
          onOpenChange={setIsManageQtyModalOpen}
          order={orderToManageQty}
          onUpdateQty={handleUpdateQty}
        />
      </div>
    );
  }

  return (
    <div>
      <PageMeta
        title="Vendor Management Admin | Purchase Orders Across Years | TailAdmin"
        description="Comprehensive supplier directory with contact CRUD, year & month filter tabs (March-2026), PO revision tracking, and order assignment."
      />

      <PageBreadcrumb pageTitle="Vendor Management & PO Allocations" />

      {/* ERP Tabs */}
      <ErpNavTabs />

      {/* Top 4 Key Metrics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              <UsersIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Strategic CNC Vendors
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                {vendors.length} Contracted Partners
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            5 Verified GSTINs & CNC Machining shops
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
              <ClockIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                March-2026 Live Orders
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                {marchOrders.length} Orders (${marchTotalValue.toLocaleString()})
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Active machining lots assigned across shop floors
          </p>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <TruckDeliveryIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                CNC Given vs Scrap Qty
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                {totalGivenQty.toLocaleString()} Given / {totalRejectedQty} Scrap
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            {totalCompletedQty.toLocaleString()} units accepted • Scrap loss tracking active
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
              <CheckCircleIcon className="size-6" />
            </div>
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Avg CNC Yield Rate
              </span>
              <h4 className="text-title-sm font-bold text-gray-800 dark:text-white/90">
                {avgYieldRate}% Yield Pass
              </h4>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            ${totalCommittedValue.toLocaleString()} total committed spend
          </p>
        </div>
      </div>

      {/* Main Switcher Tabs */}
      <div className="mb-6 flex border-b border-gray-200 dark:border-gray-800">
        <button
          type="button"
          onClick={() => setActiveMainTab("orders")}
          className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
            activeMainTab === "orders"
              ? "border-brand-500 text-brand-600 dark:text-brand-400"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
          }`}
        >
          <DocIcon className="size-4" />
          <span>Orders Across Years & Revisions (March-2026)</span>
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            {orders.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveMainTab("vendors")}
          className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
            activeMainTab === "vendors"
              ? "border-brand-500 text-brand-600 dark:text-brand-400"
              : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400"
          }`}
        >
          <UsersIcon className="size-4" />
          <span>Vendor Directory & Contact CRUD (5 Suppliers)</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-700 dark:bg-white/10 dark:text-gray-300">
            {vendors.length}
          </span>
        </button>
      </div>

      {/* Active Tab View */}
      {activeMainTab === "orders" ? (
        <VendorOrdersTable
          orders={orders}
          vendors={vendors}
          onOpenAssignModal={(ord) => {
            setOrderToAssign(ord);
            setIsAssignModalOpen(true);
          }}
          onOpenRevisionModal={(ord) => {
            setOrderToReviewRevision(ord);
            setIsRevisionModalOpen(true);
          }}
          onOpenManageQtyModal={(ord) => {
            setOrderToManageQty(ord);
            setIsManageQtyModalOpen(true);
          }}
        />
      ) : (
        <VendorDirectoryTable
          vendors={vendors}
          orders={orders}
          onAddNewVendor={() => {
            setVendorToEdit(null);
            setIsVendorModalOpen(true);
          }}
          onEditVendor={(v) => {
            setVendorToEdit(v);
            setIsVendorModalOpen(true);
          }}
          onDeleteVendor={(v) => {
            setVendorToDelete(v);
            setIsDeleteModalOpen(true);
          }}
          onSelectVendor={(v) => setSearchParams({ vendorId: v.id })}
        />
      )}

      {/* Vendor Add/Edit CRUD Modal */}
      <VendorModal
        open={isVendorModalOpen}
        onOpenChange={setIsVendorModalOpen}
        vendor={vendorToEdit}
        onSave={handleSaveVendor}
      />

      {/* Delete Vendor Confirmation Modal */}
      <DeleteVendorModal
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        vendor={vendorToDelete}
        onConfirmDelete={handleDeleteVendor}
      />

      {/* Assign Order to Vendor Modal */}
      <AssignOrderModal
        open={isAssignModalOpen}
        onOpenChange={setIsAssignModalOpen}
        order={orderToAssign}
        vendors={vendors}
        onAssign={handleAssignOrder}
      />

      {/* Revision History Modal */}
      <RevisionHistoryModal
        open={isRevisionModalOpen}
        onOpenChange={setIsRevisionModalOpen}
        order={orderToReviewRevision}
      />

      {/* Manage Quantity & Scrap Modal */}
      <ManageQtyModal
        open={isManageQtyModalOpen}
        onOpenChange={setIsManageQtyModalOpen}
        order={orderToManageQty}
        onUpdateQty={handleUpdateQty}
      />
    </div>
  );
}
