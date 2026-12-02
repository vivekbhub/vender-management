import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReactSelect } from "@/components/ui/react-select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CallIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  EyeIcon,
  MapIcon,
  PencilIcon,
  PlusIcon,
  TrashBinIcon,
  UserCircleIcon,
} from "@/icons";
import { dummyVendorsData } from "@/pages/main/erp/vendors/data";
import type { ErpVendor } from "@/pages/main/erp/vendors/types";
import { useState } from "react";

export default function VendorListPage() {
  const [vendors, setVendors] = useState<ErpVendor[]>(dummyVendorsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<ErpVendor | null>(null);
  const [viewingVendor, setViewingVendor] = useState<ErpVendor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ErpVendor | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Form state
  const [fCompany, setFCompany] = useState("");
  const [fOwner, setFOwner] = useState("");
  const [fPhone, setFPhone] = useState("");
  const [fEmail, setFEmail] = useState("");
  const [fGst, setFGst] = useState("");
  const [fPan, setFPan] = useState("");
  const [fBillingAddress, setFBillingAddress] = useState("");
  const [fCity, setFCity] = useState("");
  const [fState, setFState] = useState("");
  const [fCountry, setFCountry] = useState("India");
  const [fCategory, setFCategory] = useState("CNC Machining & Actuation");
  const [fPaymentTerms, setFPaymentTerms] = useState("Net 30");

  const resetForm = () => {
    setFCompany(""); setFOwner(""); setFPhone(""); setFEmail("");
    setFGst(""); setFPan(""); setFBillingAddress(""); setFCity("");
    setFState("Maharashtra"); setFCountry("India");
    setFCategory("CNC Machining & Actuation");
    setFPaymentTerms("Net 30");
  };

  const openAdd = () => {
    setEditingVendor(null);
    resetForm();
    setIsModalOpen(true);
  };

  const openEdit = (v: ErpVendor) => {
    setEditingVendor(v);
    setFCompany(v.name);
    setFOwner(v.contact.name);
    setFPhone(v.contact.phone);
    setFEmail(v.contact.email);
    setFGst(v.gstNumber || "");
    setFPan(v.contact.panNumber || "");
    setFBillingAddress(v.contact.address);
    setFCity(v.contact.city);
    setFState(v.contact.state || "");
    setFCountry(v.contact.country);
    setFCategory(v.category);
    setFPaymentTerms(v.paymentTerms);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fCompany.trim() || !fOwner.trim()) return;

    if (editingVendor) {
      setVendors((prev) =>
        prev.map((v) =>
          v.id === editingVendor.id
            ? {
                ...v,
                name: fCompany.trim(),
                category: fCategory,
                gstNumber: fGst.trim(),
                taxId: fGst.trim(),
                paymentTerms: fPaymentTerms,
                contact: {
                  ...v.contact,
                  name: fOwner.trim(),
                  phone: fPhone.trim(),
                  email: fEmail.trim(),
                  gstNumber: fGst.trim(),
                  panNumber: fPan.trim(),
                  address: fBillingAddress.trim(),
                  city: fCity.trim(),
                  state: fState.trim(),
                  country: fCountry.trim(),
                },
              }
            : v,
        ),
      );
    } else {
      const newVendor: ErpVendor = {
        id: `ven-${Date.now()}`,
        name: fCompany.trim(),
        code: `VND-${fCompany.slice(0, 3).toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
        category: fCategory,
        tier: "Tier 2 Approved",
        rating: 4.5,
        gstNumber: fGst.trim(),
        taxId: fGst.trim(),
        paymentTerms: fPaymentTerms,
        status: "active",
        contact: {
          name: fOwner.trim(),
          title: "Owner / Proprietor",
          email: fEmail.trim(),
          phone: fPhone.trim(),
          address: fBillingAddress.trim(),
          city: fCity.trim(),
          state: fState.trim(),
          country: fCountry.trim(),
          gstNumber: fGst.trim(),
          panNumber: fPan.trim(),
        },
        cncSpecialization: fCategory,
        machineCapacity: "10+ CNC Centers",
        onTimeDeliveryRate: 95.0,
        qualityComplianceRate: 96.0,
        contractStartDate: new Date().toISOString().split("T")[0],
      };
      setVendors((prev) => [newVendor, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setVendors((prev) => prev.filter((v) => v.id !== deleteTarget.id));
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  };

  return (
    <div>
      <PageMeta
        title="Vendor Company List | Vendor Management | Admin"
        description="Manage vendor company information including owner name, contact number, GST number, and billing address."
      />
      <PageBreadcrumb pageTitle="Vendor List" />

      {/* Summary KPIs */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Total Vendors", value: vendors.length, sub: "Registered suppliers", color: "text-gray-800 dark:text-white/90" },
          { label: "Active", value: vendors.filter((v) => v.status === "active").length, sub: "Currently active", color: "text-success-600 dark:text-success-400" },
          { label: "Inactive", value: vendors.filter((v) => v.status !== "active").length, sub: "Currently inactive", color: "text-gray-500 dark:text-gray-400" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/3">
            <span className="text-xs text-gray-500 dark:text-gray-400">{kpi.label}</span>
            <div className={`mt-1 text-2xl font-bold ${kpi.color}`}>{kpi.value}</div>
            <span className="text-[11px] text-gray-400">{kpi.sub}</span>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/5">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              Vendor Company Directory
            </h3>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              Company name, owner, contact, GSTIN and billing address with full CRUD.
            </p>
          </div>
          <Button variant="default" size="sm" onClick={openAdd} className="gap-1.5">
            <PlusIcon className="size-4" />
            <span>Add Vendor</span>
          </Button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
              <TableRow>
                {[
                  "Company Name & Code",
                  "Owner / Contact Person",
                  "Contact Number & Email",
                  "GSTIN & PAN",
                  "Billing Address",
                  "Payment Terms",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <TableCell
                    key={h}
                    isHeader
                    className="whitespace-nowrap px-4 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
              {vendors.map((v) => (
                <TableRow
                  key={v.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                >
                  {/* Company */}
                  <TableCell className="px-4 py-4">
                    <span className="block text-sm font-bold text-gray-800 dark:text-white/90">
                      {v.name}
                    </span>
                    <span className="font-mono text-[11px] text-brand-600 dark:text-brand-400">
                      {v.code}
                    </span>
                  </TableCell>

                  {/* Owner */}
                  <TableCell className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <UserCircleIcon className="size-4 shrink-0 text-gray-400" />
                      <div>
                        <span className="block text-sm font-semibold text-gray-800 dark:text-white/90">
                          {v.contact.name}
                        </span>
                        <span className="text-[11px] text-gray-400">{v.contact.title}</span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Phone & Email */}
                  <TableCell className="px-4 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <CallIcon className="size-3 shrink-0 text-gray-400" />
                        <span className="text-xs text-gray-700 dark:text-gray-300">{v.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <EnvelopeIcon className="size-3 shrink-0 text-gray-400" />
                        <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">{v.contact.email}</span>
                      </div>
                    </div>
                  </TableCell>

                  {/* GST & PAN */}
                  <TableCell className="px-4 py-4">
                    <span className="block rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      GST: {v.gstNumber || v.contact.gstNumber || "—"}
                    </span>
                    {v.contact.panNumber && (
                      <span className="mt-1 block font-mono text-[10px] text-gray-500 dark:text-gray-400">
                        PAN: {v.contact.panNumber}
                      </span>
                    )}
                  </TableCell>

                  {/* Billing Address */}
                  <TableCell className="px-4 py-4">
                    <div className="flex items-start gap-1.5">
                      <MapIcon className="mt-0.5 size-3 shrink-0 text-gray-400" />
                      <div>
                        <span className="block text-xs text-gray-700 dark:text-gray-300">
                          {v.contact.address}
                        </span>
                        <span className="block text-[11px] text-gray-400">
                          {v.contact.city}, {v.contact.state}{v.contact.state ? "," : ""} {v.contact.country}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Payment Terms */}
                  <TableCell className="px-4 py-4">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      {v.paymentTerms}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        v.status === "active"
                          ? "bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400"
                      }`}
                    >
                      <span className={`size-1.5 rounded-full ${v.status === "active" ? "bg-success-500" : "bg-gray-400"}`} />
                      {v.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => setViewingVendor(v)}
                        className="gap-1 text-xs text-brand-600 hover:text-brand-700 dark:text-brand-400"
                        title="View Vendor Details"
                      >
                        <EyeIcon className="size-3.5" />
                        <span>View</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => openEdit(v)}
                        className="gap-1 text-xs"
                      >
                        <PencilIcon className="size-3" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => { setDeleteTarget(v); setIsDeleteOpen(true); }}
                        className="text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10"
                      >
                        <TrashBinIcon className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add / Edit Left-side Slider (Sheet) */}
      <Sheet open={isModalOpen} onOpenChange={setIsModalOpen}>
        <SheetContent side="right" className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6">
          <form onSubmit={handleSave} className="flex flex-col min-h-full">
            <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
              <SheetTitle className="text-base font-bold text-gray-800 dark:text-white/90">
                {editingVendor ? "Edit Vendor" : "Add New Vendor"}
              </SheetTitle>
              <SheetDescription className="text-xs text-gray-500 dark:text-gray-400">
                {editingVendor
                  ? `Update company and contact details for ${editingVendor.name}.`
                  : "Register a new vendor company with GSTIN and billing address."}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-4 py-4 flex-1">
              {/* Company Info */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Company Information
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Company Name *</label>
                    <Input required placeholder="e.g. Apex Precision Dynamics Ltd" value={fCompany} onChange={(e) => setFCompany(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">GSTIN *</label>
                    <Input placeholder="e.g. 27AABCU9603R1ZM" value={fGst} onChange={(e) => setFGst(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">PAN Number</label>
                    <Input placeholder="e.g. AABCU9603R" value={fPan} onChange={(e) => setFPan(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Payment Terms</label>
                    <ReactSelect
                      value={{ value: fPaymentTerms, label: fPaymentTerms }}
                      options={[
                        { value: "Net 30", label: "Net 30" },
                        { value: "Net 45", label: "Net 45" },
                        { value: "Net 60", label: "Net 60" },
                        { value: "Advance 50/50", label: "Advance 50/50" },
                      ]}
                      onChange={(opt) => {
                        if (opt) setFPaymentTerms(opt.value);
                      }}
                      isSearchable={false}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Category / Specialization</label>
                    <Input placeholder="e.g. CNC Machining & Actuation" value={fCategory} onChange={(e) => setFCategory(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Owner / Contact */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Owner / Contact Person
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Owner / Contact Name *</label>
                    <Input required placeholder="e.g. Rajesh Kumar" value={fOwner} onChange={(e) => setFOwner(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Contact Number *</label>
                    <Input required placeholder="+91 98201 00000" value={fPhone} onChange={(e) => setFPhone(e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <Input type="email" placeholder="owner@company.com" value={fEmail} onChange={(e) => setFEmail(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Billing Address
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Street Address / Plot</label>
                    <Input placeholder="e.g. Plot 42, Chakan Industrial Phase 2" value={fBillingAddress} onChange={(e) => setFBillingAddress(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">City</label>
                    <Input placeholder="e.g. Pune" value={fCity} onChange={(e) => setFCity(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">State</label>
                    <Input placeholder="e.g. Maharashtra" value={fState} onChange={(e) => setFState(e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">Country</label>
                    <Input placeholder="e.g. India" value={fCountry} onChange={(e) => setFCountry(e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            <SheetFooter className="mt-auto flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="default" size="sm" className="gap-1.5">
                <CheckCircleIcon className="size-4" />
                <span>{editingVendor ? "Save Changes" : "Create Vendor"}</span>
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      {/* View Vendor Detail Drawer (Sheet) */}
      <Sheet open={!!viewingVendor} onOpenChange={(open) => !open && setViewingVendor(null)}>
        <SheetContent side="right" className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl data-[side=right]:lg:max-w-2xl overflow-y-auto p-5 sm:p-6">
          {viewingVendor && (
            <div className="space-y-6">
              <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <Badge variant="light" size="sm" color={viewingVendor.status === "active" ? "success" : "gray"}>
                    {viewingVendor.status === "active" ? "Active Partner" : "Inactive"}
                  </Badge>
                  <span className="font-mono text-xs font-bold text-brand-600 dark:text-brand-400">
                    {viewingVendor.code}
                  </span>
                </div>
                <SheetTitle className="text-lg font-bold text-gray-800 dark:text-white/90 mt-2">
                  {viewingVendor.name}
                </SheetTitle>
                <SheetDescription className="text-xs text-gray-500 dark:text-gray-400">
                  {viewingVendor.category}
                </SheetDescription>
              </SheetHeader>

              {/* Contact & Owner */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Primary Contact Person</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">Contact Person</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingVendor.contact.name}</p>
                    <span className="text-[11px] text-gray-400">{viewingVendor.contact.title}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Phone Number</span>
                    <p className="font-medium text-gray-800 dark:text-white mt-0.5">{viewingVendor.contact.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-400">Email Address</span>
                    <p className="font-mono text-gray-800 dark:text-white mt-0.5">{viewingVendor.contact.email}</p>
                  </div>
                </div>
              </div>

              {/* Statutory / Tax */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Tax & Registration</h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400">GSTIN</span>
                    <p className="font-mono font-bold text-brand-600 dark:text-brand-400 mt-0.5">
                      {viewingVendor.gstNumber || viewingVendor.contact.gstNumber || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">PAN</span>
                    <p className="font-mono text-gray-800 dark:text-white mt-0.5">{viewingVendor.contact.panNumber || "—"}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Credit Terms</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">{viewingVendor.paymentTerms}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Rating</span>
                    <p className="font-semibold text-gray-800 dark:text-white mt-0.5">★ {viewingVendor.rating} / 5.0</p>
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 dark:border-white/5 dark:bg-white/2 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Registered Billing Address</h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
                  {viewingVendor.contact.address}, {viewingVendor.contact.city}, {viewingVendor.contact.state}, {viewingVendor.contact.country}
                </p>
              </div>

              <SheetFooter className="flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
                <Button variant="outline" size="sm" onClick={() => setViewingVendor(null)}>
                  Close
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const target = viewingVendor;
                    setViewingVendor(null);
                    openEdit(target);
                  }}
                >
                  Edit Vendor
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirm */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-gray-800 dark:text-white/90">Remove Vendor</DialogTitle>
            <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-gray-800 dark:text-white/90">{deleteTarget?.name}</span>?
              All related contacts and billing data will be removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex items-center justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
            <Button
              variant="default" size="sm" onClick={handleDelete}
              className="bg-error-600 text-white hover:bg-error-700 dark:bg-error-500 dark:hover:bg-error-600"
            >
              <TrashBinIcon className="me-1 size-3.5" />
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
