import { useApiMutation } from "@/shared/hooks/useApiMutation"; 
import {forgetPasswordApi} from "../api/ForgetPassword";
import { ForgetPasswordRequest, ForgetPasswordResponse } from "../../types/forgetpassword";
export function useForgetPassword() {
  return useApiMutation<ForgetPasswordRequest, ForgetPasswordResponse>({
    mutationFn: forgetPasswordApi,
  });
}