"use client";

import { useMerchant } from "@/components/hooks/useMerchant";
import MerchantTable from "./merchant-table";
import MerchantFilter from "./merchant-filter";

const Merchants = () => {
  const {
    merchantData,
    isLoading,
    refreshMerchants,
    filterMerchants,
    searchMerchants,
  } = useMerchant();

  return (
    <div className="flex flex-col gap-[1rem]">
      <div>
        <MerchantFilter
          onStatusChange={filterMerchants}
          onSearch={searchMerchants}
        />
      </div>
      <div>
        <MerchantTable
          data={merchantData.slice(0, 10)}
          resetTable={refreshMerchants}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Merchants;
