
import React from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProfileEditor from "@/components/dashboard/ProfileEditor";
import { useTranslation } from "react-i18next";

const ProfileEditPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('profile.editProfile')} | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Update your personal information on Discover Switzerland" 
        />
        <link rel="canonical" href="https://descubresuiza.com/profile/edit" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate("/dashboard")} 
            className="mb-6 group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t('profile.backToDashboard')}
          </Button>
          
          <ProfileEditor />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProfileEditPage;
