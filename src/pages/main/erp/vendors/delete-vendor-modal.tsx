import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertIcon, TrashBinIcon } from "@/icons";
import type { ErpVendor } from "./types";

export interface DeleteVendorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vendor: ErpVendor | null;
  onConfirmDelete: (id: string) => void;
}

export default function DeleteVendorModal({
  open,
  onOpenChange,
  vendor,
  onConfirmDelete,
}: DeleteVendorModalProps) {
  if (!vendor) return null;

  const handleConfirm = () => {
    onConfirmDelete(vendor.id);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="border-b border-gray-100 pb-4 dark:border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400">
              <AlertIcon className="size-6" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-gray-800 dark:text-white/90">
                Remove Vendor from Directory
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-500 dark:text-gray-400">
                Are you sure you want to delete or deactivate this vendor?
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="py-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 dark:border-white/5 dark:bg-white/[0.02]">
            <span className="block font-semibold text-gray-800 dark:text-white/90">
              {vendor.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Code: {vendor.code} • Contact: {vendor.contact.name} ({vendor.contact.email})
            </span>
          </div>

          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Active production orders assigned to this vendor will remain archived under their historical PO references.
          </p>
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
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleConfirm}
            className="gap-1.5"
          >
            <TrashBinIcon className="size-4" />
            <span>Confirm Delete</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
