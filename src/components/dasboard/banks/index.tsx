"use client";

import BankFilter from "./bank-filter";
import BankTable from "./bank-table";

const Banks = () => {
  return (
    <div className="flex flex-col gap-[1rem]">
      <div>
        <BankFilter />
      </div>
      <div>
        <BankTable
          data={[]}
          resetTable={() => console.log("reset table")}
          isLoading={false}
        />
      </div>
    </div>
  );
};

export default Banks;
