"use client";

import { SearchInput } from "@/components/ui/search-input";
import SelectField from "@/components/ui/select/select-field";
import { bankStatusData } from "@/constants/mocks/mocks";

const BankFilter = () => {
  const handleOnSelect = () => {
    console.log("Handle select");
  };

  const handleSearch = () => {
    console.log("Handle search");
  };
  return (
    <div>
      <div className="flex w-[100%] gap-4 border border-input-fill-disabled rounded-lg p-[1rem] bg-surface-primary">
        <div className="w-1/4">
          <SelectField
            id="selected field id"
            placeholder="All"
            value={{ label: "All", value: "all" }}
            onChange={handleOnSelect}
            options={bankStatusData}
            label="Status"
            className="bg-input-fill-enabled"
          />
        </div>
        <div className="flex-1">
          <SearchInput value="" onChange={handleSearch} />
        </div>
      </div>
    </div>
  );
};

export default BankFilter;
