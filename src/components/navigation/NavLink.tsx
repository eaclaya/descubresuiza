
import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  isWhite?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, className, isWhite = false }) => {
  return (
    <Link
      to={to}
      className={cn(
        "text-sm font-medium transition-colors",
        isWhite 
          ? "text-black hover:text-red-600" 
          : "text-black hover:text-red-600",
        className
      )}
    >
      {children}
    </Link>
  );
};

export default NavLink;
