"use client";
import { Button } from "@/components/ui/button";
import { getLoggedUserAddresses } from "@/actions/addresses.actions";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import type { AddressDataI, AddressI } from "@/types/address.type";
import AddressCard from "@/components/profile/AddressCard";

export default function MyAddresses() {
  const [addresses, setAddresses] = useState<AddressI[] | []>([]);
  const [isLoading, setIsLoading] = useState(true);
  async function getAddresses() {
    setIsLoading(true);
    try {
      const response: AddressDataI = await getLoggedUserAddresses();
      setAddresses(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getAddresses();
  }, []);
  return (
    <>
      <main className="min-w-0 flex-1 gap-6">
        <header className="mb-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-[#111827]">My Addresses</h1>
            <p className="mt-1 text-sm text-[#6B7280]">
              Manage your saved delivery addresses
            </p>
          </div>
          <Button
            className={
              "gap-2 py-2.5 px-5 rounded-[12px] font-semibold text-[16px] text-white"
            }
          >
            <Plus />
            Add Address
          </Button>
        </header>
        <div className="grid grid-cols-2 gap-4">
          {addresses.map((address) => (
            <AddressCard
              key={address._id}
              address={address}
              setAddresses={setAddresses}
            />
          ))}
        </div>
      </main>
    </>
  );
}
