import { useState } from "react";

export interface ConfirmationDialogProps {
  handleClose?: () => void;
  onConfirm?: () => void;
}

export const useConfirmationDialog = ({
  handleClose,
  onConfirm,
}: ConfirmationDialogProps) => {
  const [open, setOpen] = useState(false);
  //   const [openEditDialogue, setOpenEditDialogue ] = useState(false);
  const [dialogueFormCanBeSubmitted, setDialogueFormCanBeSubmitted] =
    useState<boolean>(false);

  const setDialogueFormStatus = (status: boolean) => {
    setDialogueFormCanBeSubmitted(status);
  };
  const openDialog = () => setOpen(true);
  const closeDialog = () => {
    setOpen(false);
    handleClose?.();
  };

  const handleConfirm = () => {
    setOpen(false);
    onConfirm?.();
  };

  return {
    open,
    dialogueFormCanBeSubmitted,
    setDialogueFormStatus,
    openDialog,
    closeDialog,
    handleConfirm,
    setOpen,
  };
};
