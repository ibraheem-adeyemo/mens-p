// components/MerchantDetails.tsx
"use client";

import StatusPill from "@/components/ui/table/status-pill";
import { merchantDetailsConfig } from "./merchant-details-config";
import { MerchantDetail } from "@/types/services/bank.type";

// components/BankPill.tsx
export const BankPill = ({ label }: { label: string }) => {
  return (
    <span className="bg-gray-100 text-text-primary px-4 py-2 rounded-lg text-sm">
      {label}
    </span>
  );
};

// components/MerchantDetailItem.tsx
export const MerchantDetailItem = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase text-text-secondary">
        {label}
      </p>

      <p className="text-base font-semibold text-text-primary">{value}</p>
    </div>
  );
};

export default function MerchantDetails({
  merchant,
}: {
  merchant: MerchantDetail;
}) {
  const details = merchantDetailsConfig(merchant);

  return (
    <div className="space-y-6">
      {/* Top 5 Details */}
      <div className="grid grid-cols-2 gap-8">
        {details.map((item) => (
          <MerchantDetailItem
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}

        {/* Status */}
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase text-text-secondary">
            Current Status
          </p>

          <StatusPill text={merchant.status} />
        </div>
      </div>

      {/* Linked Banks */}
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase text-text-secondary">
          Linked Banks
        </p>

        <div className="flex flex-wrap gap-3">
          {merchant.linkedBanks.map((bank, idx) => (
            <BankPill key={idx} label={bank} />
          ))}
        </div>
      </div>
    </div>
  );
}
