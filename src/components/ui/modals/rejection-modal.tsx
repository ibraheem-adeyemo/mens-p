import React, { useState } from "react";
import ModalWrapper from "./modal-wrapper";
import Button from "@/components/forms/custom-button";
import CustomTextArea from "@/components/forms/custom-textarea";

interface RejectionModalProps {
  open: boolean;
  handleClose: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  confirmButtonClassName?: string;
  cancelButtonClassName?: string;
  onConfirm: (value: string) => void;
}

const RejectionModal: React.FC<RejectionModalProps> = ({
  open,
  handleClose,
  title = "Decline User Request",
  message = "When you decline a request, the user will be able to see the reason why the request was declined.",
  confirmText = "Decline Request",
  cancelText = "Cancel",
  loading = false,
  confirmButtonClassName = "text-button-primary-label-all bg-primary-red-400",
  cancelButtonClassName = "text-text-primary bg-white",
  onConfirm,
}) => {
  const [rejectMessage, setRejectMessage] = useState<string>("");
  const baseButtonClasses =
    "!h-fit max-w-[10rem] min-w-fit px-8 !py-2 font-[600]";
  return (
    <ModalWrapper open={open} handleClose={handleClose} title={title}>
      <div className="flex flex-col gap-6">
        <p className="text-text-secondary px-4 py-6 text-[0.9rem] font-[400]">
          {message}
        </p>
        <div className="px-4">
          <CustomTextArea
            fieldHasBorder={false}
            label="Add a reason"
            onChange={(e) => setRejectMessage(e.target.value)}
            value={rejectMessage}
            maxLength={250}
          />
        </div>

        <div className="flex justify-end gap-3 bg-neutral-200 p-4">
          <Button
            text={cancelText}
            onClick={handleClose}
            className={`${baseButtonClasses} ${cancelButtonClassName}`}
            disabled={loading}
          />
          <Button
            text={confirmText}
            onClick={() => onConfirm(rejectMessage)}
            isLoading={loading}
            className={`${baseButtonClasses} ${confirmButtonClassName}`}
          />
        </div>
      </div>
    </ModalWrapper>
  );
};

export default RejectionModal;
