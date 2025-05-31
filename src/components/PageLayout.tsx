
import React from "react";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  isHomePage?: boolean;
}

const PageLayout = ({ children, className, isHomePage = false }: PageLayoutProps) => {
  return (
    <div 
      className={cn(
        "min-h-screen w-full",
        isHomePage ? "homepage-layout" : "page-layout",
        className
      )}
    >
      {children}
    </div>
  );
};

export default PageLayout;
