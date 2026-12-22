import React from "react";
import NavLogo from "../atoms/NavLogo";
import Login from "../atoms/Login";
import NavContent from "../atoms/NavContent";
import LocaleSwitcher from "@/shared/components/molecules/LocaleSwitcher";

function Navbar({ isAuthenticated = false }: { isAuthenticated?: boolean }) {
  return (
    <header className="ds-bg ds-shadow-md sticky top-0 z-50 w-full px-2">
      <div className="mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-20">
        <NavLogo />
        <NavContent />
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Login isAuthenticated={isAuthenticated} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
