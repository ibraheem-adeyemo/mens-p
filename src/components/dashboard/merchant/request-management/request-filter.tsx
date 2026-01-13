"use client";

import { SearchInput } from "@/components/ui/search-input";
import SelectField from "@/components/ui/select/select-field";
import { bankStatusData } from "@/constants/mocks/mocks";
import { OptionProp } from "@/types/components";
import { useState } from "react";
import DatePicker from "@/components/ui/date-picker";

export type RequestStatus = "All" | "Paid" | "Pending" | "Declined";

interface RequestFilterProps {
  onStatusChange?: (status: RequestStatus) => void;
  onSearch?: (searchTerm: string) => void;
  onDateChange?: (date: string) => void;
}

export const RequestFilter = ({
  onStatusChange,
  onSearch,
  onDateChange,
}: RequestFilterProps) => {
  const [selectValue, setSelectValue] = useState<OptionProp | OptionProp[]>();
  const [searchValue, setSearchValue] = useState("");

  const handleStatusSelect = (e: OptionProp | OptionProp[]) => {
    const value: RequestStatus = Array.isArray(e)
      ? "All"
      : (e.value as unknown as RequestStatus);
    setSelectValue(e);
    onStatusChange?.(value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch?.(value);
  };

  const handleDateChange = (date: string) => {
    onDateChange?.(date);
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
            onChange={handleDateChange}
          />
        </div>
        <div className="w-1/4">
          <SelectField
            id="request-status-filter"
            placeholder="All"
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
            placeholder="Search by customer name or Request ID"
          />
        </div>
      </div>
    </div>
  );
};
