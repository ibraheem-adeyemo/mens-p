"use client";

import { useMerchant } from "@/components/hooks/useMerchant";
import { MerchantRequestFilter } from "./merchant-request-filter";
import MerchantRequestTable from "./merchant-request-table";

const Merchantsrequest = () => {
  const {
    merchantRequestData,
    isLoading,
    refreshMerchants,
    filterMerchants,
    searchMerchants,
  } = useMerchant();

  return (
    <div className="flex flex-col gap-[1rem]">
      <div>
        <MerchantRequestFilter
          onStatusChange={filterMerchants}
          onSearch={searchMerchants}
        />
      </div>
      <div>
        <MerchantRequestTable
          data={merchantRequestData.slice(0, 10)}
          resetTable={refreshMerchants}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Merchantsrequest;
