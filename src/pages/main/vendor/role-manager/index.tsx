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
  CheckCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashBinIcon,
  UserCircleIcon,
} from "@/icons";
import { useState } from "react";

export type UserRole = "Admin" | "Manager" | "Accountant" | "Customer";

export interface RoleUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  status: "active" | "inactive";
  createdAt: string;
}

const roleBadgeColor: Record<UserRole, "primary" | "warning" | "info" | "success"> = {
  Admin: "primary",
  Manager: "warning",
  Accountant: "info",
  Customer: "success",
};

const initialUsers: RoleUser[] = [
  {
    id: "usr-001",
    name: "Rohit Sharma",
    email: "rohit.sharma@apexprecision.com",
    phone: "+91 98201 11001",
    role: "Admin",
    department: "Executive Management",
    status: "active",
    createdAt: "2024-01-10",
  },
  {
    id: "usr-002",
    name: "Priya Patel",
    email: "priya.patel@apexprecision.com",
    phone: "+91 90210 22002",
    role: "Manager",
    department: "Procurement & Supply Chain",
    status: "active",
    createdAt: "2024-02-14",
  },
  {
    id: "usr-003",
    name: "Ankit Mehta",
    email: "ankit.mehta@apexprecision.com",
    phone: "+91 91234 33003",
    role: "Manager",
    department: "Quality & CNC Engineering",
    status: "active",
    createdAt: "2024-03-05",
  },
  {
    id: "usr-004",
    name: "Swati Desai",
    email: "swati.desai@apexprecision.com",
    phone: "+91 93001 44004",
    role: "Manager",
    department: "Sales & Account Management",
    status: "active",
    createdAt: "2024-04-18",
  },
  {
    id: "usr-008",
    name: "Neha Kulkarni",
    email: "neha.kulkarni@apexprecision.com",
    phone: "+91 98230 55008",
    role: "Accountant",
    department: "Finance, Billing & TDS",
    status: "active",
    createdAt: "2024-05-02",
  },
  {
    id: "usr-005",
    name: "CNC Parts Pvt Ltd",
    email: "orders@cncparts.in",
    phone: "+91 9900012345",
    role: "Customer",
    department: "External Customer",
    status: "active",
    createdAt: "2024-05-20",
  },
  {
    id: "usr-006",
    name: "Precision Components Corp",
    email: "procurement@precisioncomp.com",
    phone: "+91 9880099001",
    role: "Customer",
    department: "External Customer",
    status: "active",
    createdAt: "2024-06-01",
  },
  {
    id: "usr-007",
    name: "AeroFab Industries",
    email: "supply@aerofab.in",
    phone: "+91 9970055012",
    role: "Customer",
    department: "External Customer",
    status: "inactive",
    createdAt: "2024-06-15",
  },
];

export default function RoleManagerPage() {
  const [users, setUsers] = useState<RoleUser[]>(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<RoleUser | null>(null);
  const [filterRole, setFilterRole] = useState<UserRole | "All">("All");
  const [deleteTarget, setDeleteTarget] = useState<RoleUser | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formRole, setFormRole] = useState<UserRole>("Manager");
  const [formDept, setFormDept] = useState("");
  const [formStatus, setFormStatus] = useState<"active" | "inactive">("active");

  const openAdd = () => {
    setEditingUser(null);
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormRole("Manager");
    setFormDept("");
    setFormStatus("active");
    setIsModalOpen(true);
  };

  const openEdit = (u: RoleUser) => {
    setEditingUser(u);
    setFormName(u.name);
    setFormEmail(u.email);
    setFormPhone(u.phone);
    setFormRole(u.role);
    setFormDept(u.department);
    setFormStatus(u.status);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) return;
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                name: formName.trim(),
                email: formEmail.trim(),
                phone: formPhone.trim(),
                role: formRole,
                department: formDept.trim(),
                status: formStatus,
              }
            : u,
        ),
      );
    } else {
      const newUser: RoleUser = {
        id: `usr-${Date.now()}`,
        name: formName.trim(),
        email: formEmail.trim(),
        phone: formPhone.trim(),
        role: formRole,
        department: formDept.trim() || "General",
        status: formStatus,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setUsers((prev) => [newUser, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  };

  const filtered =
    filterRole === "All" ? users : users.filter((u) => u.role === filterRole);

  const roleCounts = {
    All: users.length,
    Admin: users.filter((u) => u.role === "Admin").length,
    Manager: users.filter((u) => u.role === "Manager").length,
    Accountant: users.filter((u) => u.role === "Accountant").length,
    Customer: users.filter((u) => u.role === "Customer").length,
  };

  return (
    <div>
      <PageMeta
        title="Role Manager | Vendor Management | Admin"
        description="Manage system user roles — Admin, Manager, Accountant, and Customer — with full CRUD operations."
      />
      <PageBreadcrumb pageTitle="Role Manager" />

      {/* KPI Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {(["All", "Admin", "Manager", "Accountant", "Customer"] as const).map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setFilterRole(role)}
            className={`rounded-2xl border p-5 text-start transition-all ${
              filterRole === role
                ? "border-brand-500 bg-brand-50 dark:border-brand-400 dark:bg-brand-500/15"
                : "border-gray-200 bg-white hover:border-gray-300 dark:border-white/5 dark:bg-white/3 dark:hover:border-white/10"
            }`}
          >
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {role === "All" ? "Total Users" : `${role}s`}
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span
                className={`text-2xl font-bold ${
                  filterRole === role
                    ? "text-brand-600 dark:text-brand-400"
                    : "text-gray-800 dark:text-white/90"
                }`}
              >
                {roleCounts[role]}
              </span>
              <span className="text-xs text-gray-400">
                {role === "All" ? "total" : "users"}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Table Card */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/5">
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">
              User Role Directory
            </h3>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              Manage access roles for Admins, Managers, Accountants, and Customers across the platform.
            </p>
          </div>
          <Button variant="default" size="sm" onClick={openAdd} className="gap-1.5">
            <PlusIcon className="size-4" />
            <span>Add User</span>
          </Button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 bg-gray-50/75 dark:border-white/5 dark:bg-white/[0.02]">
              <TableRow>
                {["Name & Email", "Phone", "Role", "Department", "Status", "Created", "Actions"].map(
                  (h) => (
                    <TableCell
                      key={h}
                      isHeader
                      className="px-5 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
                    >
                      {h}
                    </TableCell>
                  ),
                )}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-100 dark:divide-white/5">
              {filtered.map((u) => (
                <TableRow
                  key={u.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02]"
                >
                  <TableCell className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-500/15">
                        <UserCircleIcon className="size-4 text-brand-500" />
                      </div>
                      <div>
                        <span className="block text-sm font-semibold text-gray-800 dark:text-white/90">
                          {u.name}
                        </span>
                        <span className="block font-mono text-[11px] text-gray-400">
                          {u.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {u.phone}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <Badge variant="light" size="sm" color={roleBadgeColor[u.role]}>
                      {u.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-xs text-gray-500 dark:text-gray-400">
                    {u.department}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        u.status === "active"
                          ? "bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400"
                          : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${u.status === "active" ? "bg-success-500" : "bg-gray-400"}`}
                      />
                      {u.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-xs text-gray-400">
                    {u.createdAt}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => openEdit(u)}
                        className="gap-1 text-xs"
                      >
                        <PencilIcon className="size-3" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => {
                          setDeleteTarget(u);
                          setIsDeleteOpen(true);
                        }}
                        className="text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10"
                      >
                        <TrashBinIcon className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-sm text-gray-400"
                  >
                    No users found for this role.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add / Edit Left-side Slider (Sheet) */}
      <Sheet open={isModalOpen} onOpenChange={setIsModalOpen}>
        <SheetContent side="right" className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg data-[side=right]:md:max-w-xl overflow-y-auto p-5 sm:p-6">
          <form onSubmit={handleSave} className="flex flex-col min-h-full">
            <SheetHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
              <SheetTitle className="text-base font-bold text-gray-800 dark:text-white/90">
                {editingUser ? "Edit User Role" : "Add New User"}
              </SheetTitle>
              <SheetDescription className="text-xs text-gray-500 dark:text-gray-400">
                {editingUser
                  ? `Update access role and details for ${editingUser.name}.`
                  : "Register a new user and assign their platform role."}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-4 py-4 flex-1">
              {/* Role Selection Tiles */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Select Role *
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(["Admin", "Manager", "Accountant", "Customer"] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setFormRole(r)}
                      className={`rounded-xl border p-3 text-center transition-all ${
                        formRole === r
                          ? "border-brand-500 bg-brand-50 dark:border-brand-400 dark:bg-brand-500/15"
                          : "border-gray-200 hover:border-gray-300 dark:border-white/5 dark:hover:border-white/10"
                      }`}
                    >
                      <span
                        className={`block text-sm font-bold ${
                          formRole === r
                            ? "text-brand-600 dark:text-brand-400"
                            : "text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {r}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-gray-400">
                        {r === "Admin"
                          ? "Full system access"
                          : r === "Manager"
                            ? "Module management"
                            : r === "Accountant"
                              ? "Payments, invoices & TDS"
                              : "Order & view only"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Full Name *
                  </label>
                  <Input
                    required
                    placeholder="e.g. Rohit Sharma"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Email Address *
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="user@company.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Phone Number
                  </label>
                  <Input
                    placeholder="+91 98201 00000"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Department / Organization
                  </label>
                  <Input
                    placeholder="e.g. Procurement & Supply Chain"
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Status
                  </label>
                  <ReactSelect
                    value={{
                      value: formStatus,
                      label: formStatus === "active" ? "Active" : "Inactive",
                    }}
                    options={[
                      { value: "active", label: "Active" },
                      { value: "inactive", label: "Inactive" },
                    ]}
                    onChange={(opt) => {
                      if (opt) setFormStatus(opt.value as "active" | "inactive");
                    }}
                    isSearchable={false}
                  />
                </div>
              </div>
            </div>

            <SheetFooter className="mt-auto flex flex-row items-center justify-end gap-3 border-t border-gray-100 pt-4 pb-6 dark:border-white/5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="default" size="sm" className="gap-1.5">
                <CheckCircleIcon className="size-4" />
                <span>{editingUser ? "Save Changes" : "Create User"}</span>
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-gray-800 dark:text-white/90">
              Remove User Access
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-gray-800 dark:text-white/90">
                {deleteTarget?.name}
              </span>{" "}
              ({deleteTarget?.role}) from the system? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDeleteOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleDelete}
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
