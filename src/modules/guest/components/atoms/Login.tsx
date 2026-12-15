import React from "react";
import { Button } from "@/shared/components/ui/button";
function Login() {
  return (
    <div className="flex md:gap-2">
      <Button className="bg-white text-[12px] md:text-[14px]">
        تسجيل الدخول
      </Button>
      <Button className="hidden text-[#EBEBEB] bg-[#B9A666] py-2 px-4 text-[12px] sm:inline-flex md:text-[14px] ">
        + أضف عقار
      </Button>
    </div>
  );
}

export default Login;
