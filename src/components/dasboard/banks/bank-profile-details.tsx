import Image from "next/image";
import { ReactElement } from "react";
import { BankDataDetail } from "@/types/services/bank.type";
export const Card = ({
  children,
  title = "",
  className = "",
}: {
  children: ReactElement;
  title?: string;
  className?: string;
}) => {
  return (
    <div
      className={`bg-surface-primary rounded-xl border border-input-fill-disabled ${className}`}
    >
      {title && (
        <div className="border-b-1 p-4 font-semibold text-text-primary border-input-fill-disabled">
          {title}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};

export const StatusBadge = ({ status }: { status: string }) => {
  const isActive = status.toLowerCase() === "active";
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium
      ${isActive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isActive ? "bg-green-500" : "bg-red-500"}`}
      ></span>
      {status}
    </div>
  );
};

export const MetricItem = ({
  label,
  value,
  growth,
}: {
  label: string;
  value: string | number;
  growth: string;
}) => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-xl">
      <p className="text-text-primary text-sm">{label}</p>

      <div className="flex items-end justify-between mt-2">
        <p className="text-3xl font-semibold">{value}</p>

        {growth && (
          <p className="text-green-600 text-sm font-medium">{growth}</p>
        )}
      </div>
    </div>
  );
};

export const BankProfileCard = ({ data }: { data: BankDataDetail }) => {
  return (
    <div className="space-y-4">
      {/* Top Section */}
      <Card className="text-center">
        <>
          <div className="flex justify-center mb-4">
            <Image
              src={data?.logo}
              width={60}
              height={60}
              alt="bank logo"
              className="rounded-md"
            />
          </div>

          <h1 className="text-xl font-bold">{data.name}</h1>

          <p className="text-text-secondary text-sm mt-1">{data.email}</p>

          <div className="flex justify-center mt-3">
            <StatusBadge status={data.status} />
          </div>

          <p className="text-text-secondary mt-4 text-sm">Bank Code</p>
          <p className="font-semibold text-lg">{data.bankCode}</p>
        </>
      </Card>

      {/* Status Metrics */}
      <Card title="Status Metrics">
        <>
          {/* API Status */}
          <div className="bg-blue-50 p-4 rounded-xl flex justify-between items-center mb-4">
            <p className="text-text-primary font-medium">API Status</p>

            <div className="flex items-center gap-2 text-text-primary">
              <span
                className={`w-2 h-2 rounded-full 
               ${data.apiStatus === "Connected" ? "bg-green-500" : "bg-red-500"}`}
              ></span>
              {data.apiStatus}
            </div>
          </div>

          {/* Active Merchants */}
          <MetricItem
            label="Active Merchants"
            value={data.activeMerchants}
            growth={data.growth}
          />
        </>
      </Card>
    </div>
  );
};
