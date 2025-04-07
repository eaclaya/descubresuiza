
import React from "react";
import TopNav from "@/components/TopNav";

interface HeaderProps {
  isHomePage?: boolean;
  forceWhite?: boolean;
}

const Header: React.FC<HeaderProps> = ({ isHomePage = false, forceWhite = false }) => {
  return (
    <header>
      <TopNav isHomePage={isHomePage} forceWhite={forceWhite} />
    </header>
  );
};

export default Header;
