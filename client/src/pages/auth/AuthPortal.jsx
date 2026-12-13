import React, { useEffect } from 'react';

export default function AuthPortal({ initialTab = 'login' }) {
  useEffect(() => {
    document.title = 'SSP | Student Portal';
  }, []);

  const src = initialTab === 'register' ? '/ssp-portal.html?tab=register' : '/ssp-portal.html';

  return (
    <iframe
      src={src}
      title="SSP | Student Portal"
      style={{
        width: '100vw',
        height: '100vh',
        border: 'none',
        display: 'block',
      }}
    />
  );
}
