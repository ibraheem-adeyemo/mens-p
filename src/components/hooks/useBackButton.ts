import { useState } from "react";

export const useBackButton = () => {
  const [hasBackButton, setHasBackButton] = useState<boolean>(true);

  const hideBackButton = () => {
    setHasBackButton(false);
    console.log(hasBackButton);
  };
  return {
    hasBackButton,
    hideBackButton,
  };
};
