import { InfoIcon } from "@/assets/icons/dashboardIcons";

export default function InfoAlert({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 bg-[var(--active-blue-100)] border border-l-6 border-l-active-blue-400 border-input-fill-disabled text-text-primary px-4 py-3 rounded-lg text-md">
      <InfoIcon className="w-9 h-9" />
      <p>{message}</p>
    </div>
  );
}
