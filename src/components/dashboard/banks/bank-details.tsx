"use client";
import React, { useState } from "react";
import BankFilter from "./bank-filter";
import { BankProfileCard } from "./bank-profile-details";
import BankMarchantTable from "./bank-marchant-table";
import BankActivitiesTable from "./bank-activities-table";
import { useBank } from "@/components/hooks/useBank";

const BankDetails = () => {
  const { bankDetail, bankActivities, bankMerchants } = useBank();

  const [infoTab, setInfoTab] = useState<1 | 2>(1);
  const TabHeader = () => {
    return (
      <div className="flex gap-[2rem] cursor-pointer">
        <div
          className={`text-text-primary pb-3 ${infoTab === 1 ? "border-b-3 border-button-primary-fill-enabled font-bold" : ""}`}
          onClick={() => setInfoTab(1)}
        >{`Marchants (${3})`}</div>
        <div
          className={`text-text-primary pb-3  ${infoTab === 2 && "border-b-3 border-button-primary-fill-enabled font-bold"}`}
          onClick={() => setInfoTab(2)}
        >
          Activity Log
        </div>
      </div>
    );
  };
  return (
    <div className="flex flex-col md:flex-row gap-[1rem]">
      <div className="flex flex-col gap-[1rem] w-full md:w-3/4">
        <div>
          <TabHeader />
          <BankFilter />
        </div>
        <div>
          {infoTab === 1 && (
            <BankMarchantTable
              data={bankMerchants}
              resetTable={() => console.log("reset table")}
              isLoading={false}
            />
          )}
          {infoTab === 2 && (
            <BankActivitiesTable
              data={bankActivities}
              resetTable={() => console.log("reset table")}
              isLoading={false}
            />
          )}
        </div>
      </div>
      <div className="w-full md:w-1/4">
        {bankDetail && <BankProfileCard data={bankDetail} />}
      </div>
    </div>
  );
};

export default BankDetails;
