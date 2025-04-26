
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import SwissProgressBar from './SwissProgressBar';
import { ChatBot } from './chat/ChatBot';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      <Header />
      <SwissProgressBar />
      {children}
      <ChatBot />
      <Footer />
    </>
  );
};

export default MainLayout;
