
import React from 'react';
import { useSecretAdminAccess } from '@/hooks/useSecretAdminAccess';
import SecretLoginModal from './SecretLoginModal';

const SecretAdminProvider = ({ children }: { children: React.ReactNode }) => {
  const { showLoginModal, setShowLoginModal } = useSecretAdminAccess();

  return (
    <>
      {children}
      
      {showLoginModal && (
        <SecretLoginModal
          isOpen={!!showLoginModal}
          onClose={() => setShowLoginModal(null)}
          type={showLoginModal as 'secret' | 'super' | 'emergency' | 'stealth'}
        />
      )}
    </>
  );
};

export default SecretAdminProvider;
