import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { DoctorRoomPage } from './pages/DoctorRoomPage';

function App() {
  const path = window.location.pathname;
  
  if (path === '/admin' || path === '/admin/') {
    return <AdminPage />;
  }
  
  if (path === '/doctor' || path === '/doctor/') {
    return <DoctorRoomPage />;
  }
  
  return (
    <ErrorBoundary>
      <HomePage />
    </ErrorBoundary>
  );
}

export default App;