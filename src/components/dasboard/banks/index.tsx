"use client";

import { useBank } from "@/components/hooks/useBank";
import BankFilter from "./bank-filter";
import BankTable from "./bank-table";

const Banks = () => {
  const { bankData } = useBank();
  return (
    <div className="flex flex-col gap-[1rem]">
      <div>
        <BankFilter />
      </div>
      <div>
        <BankTable
          data={bankData}
          resetTable={() => console.log("reset table")}
          isLoading={false}
        />
      </div>
    </div>
  );
};

export default Banks;
