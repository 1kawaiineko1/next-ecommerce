import { Building2, MapPin, Pencil, Phone, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { AddressI } from "@/types/address.type";
import { removeAddress } from "@/actions/addresses.actions";
import { toast } from "sonner";

type AddressCardProps = {
  address: AddressI;
  onEdit?: (address: AddressI) => void;

  setAddresses: (addresses: AddressI[]) => void;
};

export default function AddressCard({
  address,
  onEdit,
  setAddresses,
}: AddressCardProps) {
  async function deleteAddress(addressId: string) {
    try {
      const response = await removeAddress(addressId);
      toast.success(response.message);
      setAddresses(response.data);
    } catch (error) {
      console.log(error);
      toast.error("failed to remove product from cart");
    }
  }

  return (
    <Card className="flex-col gap-4 rounded-[12px] border border-[#F3F4F6] bg-white p-5 shadow-sm ring-0 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
          <MapPin aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base leading-6 font-semibold text-[#111827]">
            {address.name}
          </h3>
          <p className="mt-1 break-words text-sm leading-6 text-[#4B5563]">
            {address.details}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-5 text-[#6B7280]">
            <span className="inline-flex min-w-0 items-center gap-1.5 break-all">
              <Phone
                aria-hidden="true"
                className="size-3.5 shrink-0 fill-current"
              />
              {address.phone}
            </span>
            <span className="inline-flex min-w-0 items-center gap-1.5 break-words">
              <Building2 aria-hidden="true" className="size-3.5 shrink-0" />
              {address.city}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 justify-end gap-2 sm:justify-start">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Edit ${address.name} address`}
          disabled={!onEdit}
          onClick={onEdit ? () => onEdit(address) : undefined}
          className="size-9 rounded-[10px] bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] disabled:opacity-100"
        >
          <Pencil aria-hidden="true" className="size-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Delete ${address.name} address`}
          onClick={() => deleteAddress(address._id)}
          className="size-9 rounded-[10px] bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] disabled:opacity-100"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </Card>
  );
}
