
import React from "react";
import { cn } from "@/lib/utils";
import Header from "./Header";
import Footer from "./Footer";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  isHomePage?: boolean;
  includeHeader?: boolean;
  includeFooter?: boolean;
}

const PageLayout = ({ 
  children, 
  className, 
  isHomePage = false,
  includeHeader = true,
  includeFooter = true
}: PageLayoutProps) => {
  return (
    <div 
      className={cn(
        "min-h-screen w-full",
        isHomePage ? "homepage-layout" : "page-layout",
        className
      )}
    >
      {includeHeader && <Header />}
      <div className="flex-grow">
        {children}
      </div>
      {includeFooter && <Footer />}
    </div>
  );
};

export default PageLayout;
