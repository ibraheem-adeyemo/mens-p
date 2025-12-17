"use client";

import { useBank } from "@/components/hooks/useBank";
import MerchantTable from "./merchant-table";

const Banks = () => {
  const { bankData } = useBank();
  return (
    <div className="flex flex-col gap-[1rem]">
      <div>{/* <BankFilter /> */}</div>
      <div>
        <MerchantTable
          data={bankData}
          resetTable={() => console.log("reset table")}
          isLoading={false}
        />
      </div>
    </div>
  );
};

export default Banks;
