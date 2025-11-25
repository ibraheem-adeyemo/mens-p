import { useAlert } from "@/hooks/useAlert";
import { useLogoutMutation } from "@/lib/redux/services/login-api";
import { useEffect } from "react";
// import { storageService } from '@/helpers/helpers';
import { useRouter } from "next/navigation";
// import { Routes } from '@/constants/routes';
// import { handleApiError } from '@/helpers/error-handlers';
const useLogout = () => {
  const { showError, showSuccess } = useAlert();
  const router = useRouter();
  const [logoutMutation, setLogoutMutation] = useLogoutMutation();

  async function logout() {
    await logoutMutation();
  }

  //   useEffect(() => {
  //     if (setLogoutMutation.isSuccess) {
  //       showSuccess('Logout successful', 'Logout');
  //       storageService().clearLoginData();
  //       router.push(Routes.login);
  //     } else if (setLogoutMutation.isError) {
  //       handleApiError(setLogoutMutation.error, {
  //         toast: showError,
  //         title: 'Logout',
  //       });
  //     }
  //   }, [setLogoutMutation.isSuccess, setLogoutMutation.isError]);

  return {
    logout,
    isLoggingOut: setLogoutMutation.isLoading,
    isLogoutSuccess: setLogoutMutation.isSuccess,
  };
};

export default useLogout;
