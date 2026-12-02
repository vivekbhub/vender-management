import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { CheckCircleIcon, UserCircleIcon } from "@/icons";
import { useEffect, useState } from "react";
import type { ErpVendor } from "./types";

export interface VendorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vendor: ErpVendor | null;
  onSave: (vendor: ErpVendor) => void;
}

export default function VendorModal({
  open,
  onOpenChange,
  vendor,
  onSave,
}: VendorModalProps) {
  const isEditing = !!vendor;

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [category, setCategory] = useState("CNC Machining & Actuation");
  const [taxId, setTaxId] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [cncSpecialization, setCncSpecialization] = useState("");
  const [machineCapacity, setMachineCapacity] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("Net 45");

  // Contact fields
  const [contactName, setContactName] = useState("");
  const [contactTitle, setContactTitle] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("India");

  useEffect(() => {
    if (vendor) {
      setName(vendor.name);
      setCode(vendor.code);
      setCategory(vendor.category);
      setTaxId(vendor.taxId);
      setGstNumber(vendor.gstNumber || vendor.contact.gstNumber || "");
      setPanNumber(vendor.contact.panNumber || "");
      setCncSpecialization(vendor.cncSpecialization || "5-Axis Milling & Turning");
      setMachineCapacity(vendor.machineCapacity || "12 CNC Centers");
      setPaymentTerms(vendor.paymentTerms);
      setContactName(vendor.contact.name);
      setContactTitle(vendor.contact.title);
      setContactEmail(vendor.contact.email);
      setContactPhone(vendor.contact.phone);
      setAddress(vendor.contact.address);
      setCity(vendor.contact.city);
      setState(vendor.contact.state || "");
      setCountry(vendor.contact.country);
    } else {
      setName("");
      setCode(`VND-${Math.floor(1000 + Math.random() * 9000)}`);
      setCategory("CNC Machining & Actuation");
      setTaxId("GSTIN-" + Math.floor(10000 + Math.random() * 90000));
      setGstNumber("27AABCU" + Math.floor(1000 + Math.random() * 9000) + "R1ZM");
      setPanNumber("AABCU" + Math.floor(1000 + Math.random() * 9000) + "R");
      setCncSpecialization("5-Axis Milling & Turning (ISO 9001)");
      setMachineCapacity("10 DMG Mori / Mazak Centers");
      setPaymentTerms("Net 30");
      setContactName("");
      setContactTitle("Procurement Liaison");
      setContactEmail("");
      setContactPhone("");
      setAddress("");
      setCity("");
      setState("Maharashtra");
      setCountry("India");
    }
  }, [vendor, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactName.trim() || !contactEmail.trim()) return;

    const updatedVendor: ErpVendor = {
      id: vendor?.id || `ven-${Date.now()}`,
      name: name.trim(),
      code: code.trim() || `VND-${Math.floor(1000 + Math.random() * 9000)}`,
      category,
      tier: vendor?.tier || "Tier 2 Approved",
      rating: vendor?.rating || 4.85,
      taxId: taxId.trim(),
      gstNumber: gstNumber.trim(),
      cncSpecialization: cncSpecialization.trim(),
      machineCapacity: machineCapacity.trim(),
      paymentTerms,
      status: vendor?.status || "active",
      contact: {
        name: contactName.trim(),
        title: contactTitle.trim() || "Operations Liaison",
        email: contactEmail.trim(),
        phone: contactPhone.trim(),
        address: address.trim(),
        city: city.trim(),
        state: state.trim(),
        country: country.trim(),
        gstNumber: gstNumber.trim(),
        panNumber: panNumber.trim(),
      },
      onTimeDeliveryRate: vendor?.onTimeDeliveryRate || 97.5,
      qualityComplianceRate: vendor?.qualityComplianceRate || 98.8,
      contractStartDate:
        vendor?.contractStartDate || new Date().toISOString().split("T")[0],
    };

    onSave(updatedVendor);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                <UserCircleIcon className="size-6" />
              </div>
              <div>
                <DialogTitle className="text-base font-bold text-gray-800 dark:text-white/90">
                  {isEditing ? "Edit Vendor & Contact Profile" : "Add New Supplier / Vendor"}
                </DialogTitle>
                <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                  {isEditing
                    ? `Update commercial terms and point of contact for ${vendor.name}`
                    : "Register a new external manufacturing vendor into the ERP procurement directory."}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Company Info Header */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Company & Commercial Information
              </h4>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Vendor Company Name *
                  </label>
                  <Input
                    required
                    placeholder="e.g. Apex Precision Dynamics Ltd"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Vendor Code
                  </label>
                  <Input
                    placeholder="e.g. VND-APEX-01"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Industry Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                  >
                    <option value="CNC Machining & Actuation">CNC Machining & Actuation</option>
                    <option value="Raw Alloys, Forged Steel & Titanium">Raw Alloys, Forged Steel & Titanium</option>
                    <option value="Electric Drives, SMT & Servos">Electric Drives, SMT & Servos</option>
                    <option value="Valves, Manifolds & Actuators">Valves, Manifolds & Actuators</option>
                    <option value="Composite Components & Autoclaves">Composite Components & Autoclaves</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    GSTIN / Tax ID *
                  </label>
                  <Input
                    placeholder="e.g. 27AABCU9603R1ZM"
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    PAN Number
                  </label>
                  <Input
                    placeholder="e.g. AABCU9603R"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    CNC Machining Specialization
                  </label>
                  <Input
                    placeholder="e.g. 5-Axis Aerospace Milling & Precision Turning"
                    value={cncSpecialization}
                    onChange={(e) => setCncSpecialization(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Machine Capacity / Shop Floor
                  </label>
                  <Input
                    placeholder="e.g. 16 DMG Mori / Mazak Centers"
                    value={machineCapacity}
                    onChange={(e) => setMachineCapacity(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Payment Terms
                  </label>
                  <select
                    value={paymentTerms}
                    onChange={(e) => setPaymentTerms(e.target.value)}
                    className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                  >
                    <option value="Net 30">Net 30 Days</option>
                    <option value="Net 45">Net 45 Days</option>
                    <option value="Net 60">Net 60 Days</option>
                    <option value="Advance 50/50">Advance 50 / 50</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Person Details */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Primary Contact Liaison (CRUD)
              </h4>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Contact Person Name *
                  </label>
                  <Input
                    required
                    placeholder="e.g. Marcus Vance"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Designation / Title
                  </label>
                  <Input
                    placeholder="e.g. Chief Procurement Liaison"
                    value={contactTitle}
                    onChange={(e) => setContactTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Official Email Address *
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="e.g. marcus.vance@apexprecision.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Direct Telephone / Mobile
                  </label>
                  <Input
                    placeholder="e.g. +1 (555) 234-8901"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Street Address & Facility
                  </label>
                  <Input
                    placeholder="e.g. 1400 Industrial Pkwy, Suite 400"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    City
                  </label>
                  <Input
                    placeholder="e.g. Pune"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    State / Province
                  </label>
                  <Input
                    placeholder="e.g. Maharashtra"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                    Country
                  </label>
                  <Input
                    placeholder="e.g. India"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="flex items-center justify-end gap-2 border-t border-gray-100 pt-4 dark:border-white/5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="default" size="sm" className="gap-1.5">
              <CheckCircleIcon className="size-4" />
              <span>{isEditing ? "Save Contact Updates" : "Create Vendor"}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
