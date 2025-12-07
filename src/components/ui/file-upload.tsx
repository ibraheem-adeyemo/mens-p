import { FileUploadIcon } from "@/assets/icons/dashboardIcons";
import { useRef, useState } from "react";

export default function FileUpload({
  label,
  name,
  setFieldValue,
}: {
  label: string;
  name: string;
  setFieldValue: (field: string, value: File | null) => void;
}) {
  const [fileUploaded, setFileUploaded] = useState<File | null>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFieldValue(name, file);
    setFileUploaded(file);
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-text-primary">{label}</label>

      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border border-input-fill-disabled rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50"
      >
        <span className="text-active-blue-400">
          <FileUploadIcon className="w-12 h-12" />
        </span>

        <p className="text-text-primary text-[16px]">
          Tap here to upload bank logo
        </p>
        <p className="text-text-secondary text-sm">
          JPG or PNG. File size, no more than 10MB
        </p>
        {fileUploaded && (
          <small className="mt-[0.5rem]">{fileUploaded.name}</small>
        )}
      </div>

      <input
        type="file"
        ref={fileRef}
        hidden
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
      />
    </div>
  );
}
