"use client";

import { SearchInput } from "@/components/ui/search-input";
import SelectField from "@/components/ui/select/select-field";
import { bankListData, bankStatusData } from "@/constants/mocks/mocks";
import { OptionProp } from "@/types/components";
import { useState } from "react";
import { BankStatus, useBank } from "@/components/hooks/useBank";

const MerchantFilter = () => {
  const [selectValue, setSelectValue] = useState<OptionProp | OptionProp[]>();
  const [searchValue, setSearchValue] = useState("");
  const [selectedBank, setSelectedBank] = useState();
  const { setStatusFilter } = useBank();

  const handleOnSelect = (e: OptionProp | OptionProp[]) => {
    const value: BankStatus = Array.isArray(e)
      ? "All"
      : (e.value as unknown as BankStatus);
    setSelectValue(e);
    setStatusFilter(value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);

    // optional live search
    console.log("Live searching:", value);
  };
  return (
    <div>
      <div className="flex w-[100%] gap-4 border border-input-fill-disabled rounded-lg p-[1rem] bg-surface-primary">
        <div className="w-1/4">
          <SelectField
            id="selected field id"
            placeholder="All"
            value={selectedBank}
            onChange={handleOnSelect}
            options={bankListData}
            label="Bank"
            className="bg-input-fill-enabled"
          />
        </div>
        <div className="w-1/4">
          <SelectField
            id="selected field id"
            placeholder="All"
            value={selectValue}
            onChange={handleOnSelect}
            options={bankStatusData}
            label="Status"
            className="bg-input-fill-enabled"
          />
        </div>
        <div className="flex-1">
          <SearchInput
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Search by name or code"
          />
        </div>
      </div>
    </div>
  );
};

export default MerchantFilter;
