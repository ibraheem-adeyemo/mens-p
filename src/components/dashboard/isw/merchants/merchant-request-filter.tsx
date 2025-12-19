"use client";

import { SearchInput } from "@/components/ui/search-input";
import SelectField from "@/components/ui/select/select-field";
import { bankStatusData } from "@/constants/mocks/mocks";
import { OptionProp } from "@/types/components";
import { useState } from "react";
import { MerchantStatus } from "@/components/hooks/useMerchant";
import DatePicker from "@/components/ui/date-picker";

interface MerchantFilterProps {
  onStatusChange?: (status: MerchantStatus) => void;
  onSearch?: (searchTerm: string) => void;
  onBankFilter?: (bankId: string) => void;
}

export const MerchantRequestFilter = ({
  onStatusChange,
  onSearch,
  onBankFilter,
}: MerchantFilterProps) => {
  const [selectValue, setSelectValue] = useState<OptionProp | OptionProp[]>();
  const [searchValue, setSearchValue] = useState("");
  const [selectedBank, setSelectedBank] = useState<OptionProp | OptionProp[]>();

  const handleStatusSelect = (e: OptionProp | OptionProp[]) => {
    const value: MerchantStatus = Array.isArray(e)
      ? "All"
      : (e.value as unknown as MerchantStatus);
    setSelectValue(e);
    onStatusChange?.(value);
  };

  const handleBankSelect = (e: OptionProp | OptionProp[]) => {
    const value = Array.isArray(e) ? "" : String(e.value);
    setSelectedBank(e);
    onBankFilter?.(value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch?.(value);
  };

  return (
    <div>
      <div className="flex w-[100%] gap-4 border border-input-fill-disabled rounded-lg p-[1rem] bg-surface-primary">
        <div className="w-1/4">
          <DatePicker
            label={"Request Date"}
            name={"requestDate"}
            className="bg-input-fill-enabled"
            placeholder="Please select a date"
          />
        </div>
        <div className="w-1/4">
          <SelectField
            id="merchant-status-filter"
            placeholder="All Status"
            value={selectValue}
            onChange={handleStatusSelect}
            options={bankStatusData}
            label="Status"
            className="bg-input-fill-enabled"
          />
        </div>
        <div className="flex-1">
          <SearchInput
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Search by merchant name or ID"
          />
        </div>
      </div>
    </div>
  );
};
