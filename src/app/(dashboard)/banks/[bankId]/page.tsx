"use client";
import BankDetails from "@/components/dasboard/banks/bank-details";
import { useRouter } from "next/navigation";
import { BackIcon } from "@/assets/icons/dashboardIcons";

const page = () => {
  const router = useRouter();
  return (
    <div>
      <div>
        <button
          className="text-primary-blue-200 cursor-pointer"
          onClick={() => router.back()}
        >
          <BackIcon />{" "}
        </button>
      </div>
      <BankDetails />
    </div>
  );
};

export default page;
